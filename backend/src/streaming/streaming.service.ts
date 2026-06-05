import { Injectable, BadRequestException, NotFoundException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '@/prisma/prisma.service';
import { BunnyStreamService } from './bunny-stream.service';
import * as crypto from 'crypto';

interface PlaybackToken {
  token: string;
  expiresAt: number;
  videoId: string;
  userId: string;
}

@Injectable()
export class StreamingService {
  private readonly logger = new Logger(StreamingService.name);
  private readonly tokenAuthKey: string;
  private readonly playbackTokenTTL: number = 3600; // 1 hour

  constructor(
    private prisma: PrismaService,
    private bunnyStream: BunnyStreamService,
    private configService: ConfigService,
  ) {
    this.tokenAuthKey = this.configService.get<string>('BUNNY_STREAM_TOKEN_KEY') || '';
  }

  /**
   * Upload a movie to Bunny Stream and save metadata
   */
  async uploadMovie(
    movieId: string,
    title: string,
    _description: string,
    _duration: number,
  ): Promise<{ bunnyStreamId: string; hlsUrl: string; uploadUrl: string }> {
    try {
      // Create video in Bunny Stream
      const bunnyVideo = await this.bunnyStream.createVideo(title);
      
      // Get upload URL for the video
      const uploadUrl = await this.bunnyStream.getUploadUrl(bunnyVideo.videoId);

      // Get HLS URL
      const hlsUrl = this.bunnyStream.getHlsUrl(bunnyVideo.videoId);

      // Save to database
      await this.prisma.movie.update({
        where: { id: movieId },
        data: {
          bunnyStreamId: bunnyVideo.videoId,
          hlsUrl,
          bunnyStreamUrl: hlsUrl,
        },
      });

      this.logger.log(`Movie uploaded to Bunny Stream: ${movieId}`);

      return {
        bunnyStreamId: bunnyVideo.videoId,
        hlsUrl,
        uploadUrl,
      };
    } catch (error) {
      this.logger.error(`Error uploading movie: ${error.message}`);
      throw new BadRequestException('Failed to upload movie to streaming service');
    }
  }

  /**
   * Generate secure playback token for a user
   * Ensures only authorized users can stream
   */
  async generatePlaybackToken(userId: string, movieId: string): Promise<PlaybackToken> {
    try {
      // Verify user has access (can add subscription check here)
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, isActive: true },
      });

      if (!user || !user.isActive) {
        throw new NotFoundException('User not found or inactive');
      }

      // Verify movie exists
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
        select: { id: true, bunnyStreamId: true },
      });

      if (!movie || !movie.bunnyStreamId) {
        throw new NotFoundException('Movie not found or not available for streaming');
      }

      // Generate secure token
      const expiresAt = Math.floor(Date.now() / 1000) + this.playbackTokenTTL;
      const tokenData = `${movieId}${userId}${expiresAt}${this.tokenAuthKey}`;
      const token = crypto.createHash('sha256').update(tokenData).digest('hex');

      // Log token generation for audit
      this.logger.log(`Playback token generated for user ${userId}, movie ${movieId}`);

      return {
        token,
        expiresAt,
        videoId: movie.bunnyStreamId,
        userId,
      };
    } catch (error) {
      this.logger.error(`Error generating playback token: ${error.message}`);
      throw new BadRequestException('Failed to generate playback token');
    }
  }

  /**
   * Get secure playback URL with token
   */
  async getSecurePlaybackUrl(userId: string, movieId: string): Promise<string> {
    try {
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
        select: { bunnyStreamId: true, hlsUrl: true },
      });

      if (!movie || !movie.bunnyStreamId) {
        throw new NotFoundException('Movie not available for streaming');
      }

      // Generate playback token
      const playbackToken = await this.generatePlaybackToken(userId, movieId);

      // Generate secure URL with token
      const secureUrl = this.bunnyStream.generateSecurePlaybackUrl(
        movie.bunnyStreamId,
        1, // 1 hour expiration
        this.tokenAuthKey,
      );

      // Add custom token parameter
      return `${secureUrl}&playback_token=${playbackToken.token}`;
    } catch (error) {
      this.logger.error(`Error getting secure playback URL: ${error.message}`);
      throw new BadRequestException('Failed to get playback URL');
    }
  }

  /**
   * Verify playback token validity
   */
  async verifyPlaybackToken(token: string, movieId: string, userId: string): Promise<boolean> {
    try {
      const expiresAt = Math.floor(Date.now() / 1000) + this.playbackTokenTTL;
      const expectedToken = crypto
        .createHash('sha256')
        .update(`${movieId}${userId}${expiresAt}${this.tokenAuthKey}`)
        .digest('hex');

      return token === expectedToken;
    } catch (error) {
      this.logger.error(`Error verifying playback token: ${error.message}`);
      return false;
    }
  }

  /**
   * Get playback information for a movie
   */
  async getPlaybackInfo(movieId: string, userId: string) {
    try {
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
        select: {
          id: true,
          title: true,
          duration: true,
          hlsUrl: true,
          bunnyStreamId: true,
          subtitles: true,
          language: true,
        },
      });

      if (!movie || !movie.bunnyStreamId) {
        throw new NotFoundException('Movie not available for streaming');
      }

      // Get secure playback URL
      const playbackUrl = await this.getSecurePlaybackUrl(userId, movieId);

      // Get video stats
      const stats = await this.bunnyStream.getVideoStats(movie.bunnyStreamId);

      return {
        id: movie.id,
        title: movie.title,
        duration: movie.duration,
        playbackUrl,
        subtitles: movie.subtitles,
        language: movie.language,
        stats,
      };
    } catch (error) {
      this.logger.error(`Error getting playback info: ${error.message}`);
      throw new BadRequestException('Failed to get playback information');
    }
  }

  /**
   * Record playback event for analytics
   */
  async recordPlaybackEvent(
    userId: string,
    movieId: string,
    progress: number,
    duration: number,
  ): Promise<void> {
    try {
      // Update watch history
      await this.prisma.watchHistory.upsert({
        where: {
          userId_movieId_seriesId: {
            userId,
            movieId,
            seriesId: '',
          },
        },
        update: {
          progress,
          duration,
          watchedAt: new Date(),
        },
        create: {
          userId,
          movieId,
          progress,
          duration,
        },
      });

      // Increment movie views if progress > 10%
      if (progress > 10) {
        await this.prisma.movie.update({
          where: { id: movieId },
          data: { views: { increment: 1 } },
        });
      }

      this.logger.debug(`Playback event recorded: user ${userId}, movie ${movieId}`);
    } catch (error) {
      this.logger.error(`Error recording playback event: ${error.message}`);
      // Don't throw - this is non-critical
    }
  }

  /**
   * Check transcoding status
   */
  async checkTranscodingStatus(movieId: string): Promise<{
    isComplete: boolean;
    status: string;
  }> {
    try {
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
        select: { bunnyStreamId: true },
      });

      if (!movie || !movie.bunnyStreamId) {
        throw new NotFoundException('Movie not found');
      }

      const isComplete = await this.bunnyStream.isTranscodingComplete(movie.bunnyStreamId);

      return {
        isComplete,
        status: isComplete ? 'ready' : 'processing',
      };
    } catch (error) {
      this.logger.error(`Error checking transcoding status: ${error.message}`);
      throw new BadRequestException('Failed to check transcoding status');
    }
  }

  /**
   * Get multiple quality options for a video
   */
  getQualityOptions(bunnyStreamId: string): Array<{ quality: string; url: string }> {
    return [
      {
        quality: 'Original',
        url: this.bunnyStream.getMp4Url(bunnyStreamId, 'original'),
      },
      {
        quality: '720p',
        url: this.bunnyStream.getMp4Url(bunnyStreamId, '720p'),
      },
      {
        quality: '480p',
        url: this.bunnyStream.getMp4Url(bunnyStreamId, '480p'),
      },
    ];
  }

  /**
   * Delete movie from streaming service
   */
  async deleteMovieStream(movieId: string): Promise<void> {
    try {
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
        select: { bunnyStreamId: true },
      });

      if (movie?.bunnyStreamId) {
        await this.bunnyStream.deleteVideo(movie.bunnyStreamId);
      }

      // Clear streaming URLs from database
      await this.prisma.movie.update({
        where: { id: movieId },
        data: {
          bunnyStreamId: null,
          hlsUrl: null,
          bunnyStreamUrl: null,
        },
      });

      this.logger.log(`Movie stream deleted: ${movieId}`);
    } catch (error) {
      this.logger.error(`Error deleting movie stream: ${error.message}`);
      throw new BadRequestException('Failed to delete movie stream');
    }
  }
}
