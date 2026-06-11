import { Controller, Get, Post, Delete, Body, UseGuards, Request, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WatchlistService } from './watchlist.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Watchlist')
@Controller('api/watchlist')
export class WatchlistController {
  constructor(private watchlistService: WatchlistService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Add to watchlist' })
  async addToWatchlist(@Request() req: any, @Body() body: { movieId: string }) {
    return this.watchlistService.addToWatchlist(req.user.sub, body.movieId);
  }

  @Delete(':movieId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Remove from watchlist' })
  async removeFromWatchlist(@Request() req: any, @Param('movieId') movieId: string) {
    return this.watchlistService.removeFromWatchlist(req.user.sub, movieId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get user watchlist' })
  async getUserWatchlist(
    @Request() req: any,
    @Query('skip') skip?: string,
    @Query('take') take?: string,
  ) {
    return this.watchlistService.getUserWatchlist(req.user.sub, Number(skip) || 0, Number(take) || 20);
  }

  @Get('check/:movieId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Check if movie is in watchlist' })
  async isInWatchlist(@Request() req: any, @Param('movieId') movieId: string) {
    const isInWatchlist = await this.watchlistService.isInWatchlist(req.user.sub, movieId);
    return { isInWatchlist };
  }
}
