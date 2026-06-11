import { Controller, Get, Post, Body, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WatchHistoryService } from './watch-history.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Watch History')
@Controller('api/watch-history')
export class WatchHistoryController {
  constructor(private watchHistoryService: WatchHistoryService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Add to watch history' })
  async addToHistory(
    @Request() req: any,
    @Body() body: { movieId: string; progress: number; duration: number },
  ) {
    return this.watchHistoryService.addToHistory(
      req.user.sub,
      body.movieId,
      body.progress,
      body.duration,
    );
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get user watch history' })
  async getUserHistory(
    @Request() req: any,
    @Query('skip') skip?: string,
    @Query('take') take?: string,
  ) {
    return this.watchHistoryService.getUserHistory(req.user.sub, Number(skip) || 0, Number(take) || 20);
  }

  @Get('continue-watching')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get continue watching' })
  async getContinueWatching(@Request() req: any) {
    return this.watchHistoryService.getContinueWatching(req.user.sub);
  }
}
