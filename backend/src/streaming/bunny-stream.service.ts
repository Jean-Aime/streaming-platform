import { Injectable, BadRequestException, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

interface BunnyStreamVideo {
  videoId: string;
  title: string;
  duration: number;
  dateUploaded: string;
  status: number;
  views: number;
}

@Injectable()
export class BunnyStreamService {
  private readonly logger = new Logger(BunnyStreamService.name);
  private readonly apiKey: string | undefined;
  private readonly libraryId: string | undefined;
  private readonly region: string;
  private readonly apiUrl = 'https://api.bunnycdn.com/videolibrary';

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('BUNNY_STREAM_API_KEY');
    this.libraryId = this.configService.get<string>('BUNNY_STREAM_LIBRARY_ID');
    this.region = this.configService.get<string>('BUNNY_STREAM_REGION') || 'ny';

    if (!this.apiKey || !this.libraryId) {
      this.logger.warn('Bunny Stream credentials not configured');
    }
  }

  /**
   * Create a new video in Bunny Stream
   */
  async createVideo(title: string, _videoId?: string): Promise<BunnyStreamVideo> {
    try {
      const response = await fetch(`${this.apiUrl}/${this.libraryId}/videos`, {
        method: 'POST',
        headers: {
          'AccessKey': this.apiKey || '',
          'Content-Type': 'application/json',
        } as any,
        body: JSON.stringify({ title }),
      });

      if (!response.ok) {
        throw new BadRequestException(`Failed to create video: ${response.statusText}`);
      }

      const data = await response.json() as BunnyStreamVideo;
      this.logger.log(`Video created: ${data.videoId}`);
      return data;
    } catch (error) {
      this.logger.error(`Error creating video: ${error.message}`);
      throw new InternalServerErrorException('Failed to create video in Bunny Stream');
    }
  }

  /**
   * Get video details from Bunny Stream
   */
  async getVideo(videoId: string): Promise<BunnyStreamVideo> {
    try {
      const response = await fetch(`${this.apiUrl}/${this.libraryId}/videos/${videoId}`, {
        method: 'GET',
        headers: {
          'AccessKey': this.apiKey || '',
        } as any,
      });

      if (!response.ok) {
        throw new BadRequestException('Video not found');
      }

      const data = await response.json() as BunnyStreamVideo;
      return data;
    } catch (error) {
      this.logger.error(`Error fetching video: ${error.message}`);
      throw new InternalServerErrorException('Failed to fetch video from Bunny Stream');
    }
  }

  /**
   * Get HLS playback URL for a video
   */
  getHlsUrl(videoId: string): string {
    return `https://${this.region}.bunnycdn.com/${this.libraryId}/${videoId}/playlist.m3u8`;
  }

  /**
   * Get MP4 playback URL for a video
   */
  getMp4Url(videoId: string, resolution: 'original' | '720p' | '480p' = 'original'): string {
    const resolutionPath = resolution === 'original' ? '' : `/${resolution}`;
    return `https://${this.region}.bunnycdn.com/${this.libraryId}/${videoId}/play${resolutionPath}.mp4`;
  }

  /**
   * Generate secure signed playback URL with token
   * Prevents direct access and unauthorized streaming
   */
  generateSecurePlaybackUrl(
    videoId: string,
    expirationMinutes: number = 60,
    tokenAuthenticationKey?: string,
  ): string {
    const hlsUrl = this.getHlsUrl(videoId);
    
    if (!tokenAuthenticationKey) {
      return hlsUrl;
    }

    const expirationTime = Math.floor(Date.now() / 1000) + expirationMinutes * 60;
    const hashString = `${tokenAuthenticationKey}${videoId}${expirationTime}`;
    const token = crypto.createHash('sha256').update(hashString).digest('hex');

    return `${hlsUrl}?token=${token}&expires=${expirationTime}`;
  }

  /**
   * Delete a video from Bunny Stream
   */
  async deleteVideo(videoId: string): Promise<void> {
    try {
      const response = await fetch(`${this.apiUrl}/${this.libraryId}/videos/${videoId}`, {
        method: 'DELETE',
        headers: {
          'AccessKey': this.apiKey || '',
        } as any,
      });

      if (!response.ok) {
        throw new BadRequestException('Failed to delete video');
      }

      this.logger.log(`Video deleted: ${videoId}`);
    } catch (error) {
      this.logger.error(`Error deleting video: ${error.message}`);
      throw new InternalServerErrorException('Failed to delete video from Bunny Stream');
    }
  }

  /**
   * Get video statistics
   */
  async getVideoStats(videoId: string): Promise<{ views: number; bandwidth: number }> {
    try {
      const video = await this.getVideo(videoId);
      return {
        views: video.views,
        bandwidth: 0, // Would need additional API call
      };
    } catch (error) {
      this.logger.error(`Error fetching video stats: ${error.message}`);
      throw new InternalServerErrorException('Failed to fetch video statistics');
    }
  }

  /**
   * Get upload URL for direct browser upload
   */
  async getUploadUrl(videoId: string): Promise<string> {
    try {
      const response = await fetch(
        `${this.apiUrl}/${this.libraryId}/videos/${videoId}/upload`,
        {
          method: 'GET',
          headers: {
            'AccessKey': this.apiKey || '',
          } as any,
        },
      );

      if (!response.ok) {
        throw new BadRequestException('Failed to get upload URL');
      }

      const data = await response.json() as { uploadUrl: string };
      return data.uploadUrl;
    } catch (error) {
      this.logger.error(`Error getting upload URL: ${error.message}`);
      throw new InternalServerErrorException('Failed to get upload URL');
    }
  }

  /**
   * Update video metadata
   */
  async updateVideo(
    videoId: string,
    metadata: { title?: string; description?: string },
  ): Promise<BunnyStreamVideo> {
    try {
      const response = await fetch(`${this.apiUrl}/${this.libraryId}/videos/${videoId}`, {
        method: 'POST',
        headers: {
          'AccessKey': this.apiKey || '',
          'Content-Type': 'application/json',
        } as any,
        body: JSON.stringify(metadata),
      });

      if (!response.ok) {
        throw new BadRequestException('Failed to update video');
      }

      const data = await response.json() as BunnyStreamVideo;
      this.logger.log(`Video updated: ${videoId}`);
      return data;
    } catch (error) {
      this.logger.error(`Error updating video: ${error.message}`);
      throw new InternalServerErrorException('Failed to update video');
    }
  }

  /**
   * Check if video transcoding is complete
   */
  async isTranscodingComplete(videoId: string): Promise<boolean> {
    try {
      const video = await this.getVideo(videoId);
      // Status: 0 = Queued, 1 = Transcoding, 2 = Transcoded, 3 = Error
      return video.status === 2;
    } catch (error) {
      this.logger.error(`Error checking transcoding status: ${error.message}`);
      return false;
    }
  }

  /**
   * Get all videos in library (paginated)
   */
  async listVideos(page: number = 0, pageSize: number = 100): Promise<BunnyStreamVideo[]> {
    try {
      const response = await fetch(
        `${this.apiUrl}/${this.libraryId}/videos?page=${page}&pageSize=${pageSize}`,
        {
          method: 'GET',
          headers: {
            'AccessKey': this.apiKey || '',
          } as any,
        },
      );

      if (!response.ok) {
        throw new BadRequestException('Failed to list videos');
      }

      const data = await response.json() as { items: BunnyStreamVideo[] };
      return data.items;
    } catch (error) {
      this.logger.error(`Error listing videos: ${error.message}`);
      throw new InternalServerErrorException('Failed to list videos');
    }
  }
}
