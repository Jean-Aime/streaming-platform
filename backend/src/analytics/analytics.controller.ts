import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';

@ApiTags('Analytics')
@Controller('api/analytics')
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  async getDashboardStats() {
    return this.analyticsService.getDashboardStats();
  }

  @Get('top-movies')
  @ApiOperation({ summary: 'Get top movies by views' })
  async getTopMovies(@Query('limit') limit = 10) {
    return this.analyticsService.getTopMovies(limit);
  }

  @Get('watch-time')
  @ApiOperation({ summary: 'Get watch time statistics' })
  async getWatchTimeStats() {
    return this.analyticsService.getWatchTimeStats();
  }

  @Get('user-growth')
  @ApiOperation({ summary: 'Get user growth statistics' })
  async getUserGrowth(@Query('days') days = 30) {
    return this.analyticsService.getUserGrowth(days);
  }
}
