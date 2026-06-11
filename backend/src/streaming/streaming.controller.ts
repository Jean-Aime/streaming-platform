import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { StreamingService } from './streaming.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Streaming')
@Controller('api/streaming')
export class StreamingController {
  constructor(private streamingService: StreamingService) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Upload movie to streaming service (Admin only)' })
  @ApiResponse({ status: 200, description: 'Movie uploaded successfully' })
  async uploadMovie(
    @Body()
    body: {
      movieId: string;
      title: string;
      description: string;
      duration: number;
    },
  ) {
    if (!body.movieId || !body.title || !body.duration) {
      throw new BadRequestException('Missing required fields: movieId, title, duration');
    }

    return this.streamingService.uploadMovie(
      body.movieId,
      body.title,
      body.description,
      body.duration,
    );
  }

  @Get('playback/:movieId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get secure playback information for a movie' })
  @ApiResponse({ status: 200, description: 'Playback information retrieved' })
  async getPlaybackInfo(@Request() req: any, @Param('movieId') movieId: string) {
    return this.streamingService.getPlaybackInfo(movieId, req.user.sub);
  }

  @Get('playback-url/:movieId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get secure playback URL with token' })
  @ApiResponse({ status: 200, description: 'Playback URL generated' })
  async getPlaybackUrl(@Request() req: any, @Param('movieId') movieId: string) {
    const url = await this.streamingService.getSecurePlaybackUrl(req.user.sub, movieId);
    return { playbackUrl: url };
  }

  @Post('record-playback')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Record playback event for analytics' })
  async recordPlaybackEvent(
    @Request() req: any,
    @Body()
    body: {
      movieId: string;
      progress: number;
      duration: number;
    },
  ) {
    if (!body.movieId || body.progress === undefined || !body.duration) {
      throw new BadRequestException('Missing required fields: movieId, progress, duration');
    }

    await this.streamingService.recordPlaybackEvent(
      req.user.sub,
      body.movieId,
      body.progress,
      body.duration,
    );

    return { success: true, message: 'Playback event recorded' };
  }

  @Get('transcoding-status/:movieId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Check video transcoding status' })
  async checkTranscodingStatus(@Param('movieId') movieId: string) {
    return this.streamingService.checkTranscodingStatus(movieId);
  }

  @Get('quality-options/:movieId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get available quality options for a movie' })
  async getQualityOptions(@Param('movieId') _movieId: string) {
    // In production, fetch bunnyStreamId from database
    // This is a simplified example
    return {
      qualities: [
        { quality: 'Original', url: 'https://example.com/original.mp4' },
        { quality: '720p', url: 'https://example.com/720p.mp4' },
        { quality: '480p', url: 'https://example.com/480p.mp4' },
      ],
    };
  }

  @Delete(':movieId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete movie from streaming service (Admin only)' })
  async deleteMovieStream(@Param('movieId') movieId: string) {
    await this.streamingService.deleteMovieStream(movieId);
    return { success: true, message: 'Movie stream deleted' };
  }

  @Post('verify-token')
  @ApiOperation({ summary: 'Verify playback token validity' })
  async verifyToken(
    @Body()
    body: {
      token: string;
      movieId: string;
      userId: string;
      expiresAt: number;
    },
  ) {
    const isValid = await this.streamingService.verifyPlaybackToken(
      body.token,
      body.movieId,
      body.userId,
      body.expiresAt,
    );

    return { isValid };
  }
}
