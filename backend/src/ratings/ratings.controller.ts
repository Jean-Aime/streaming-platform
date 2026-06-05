import { Controller, Get, Post, Body, UseGuards, Request, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RatingsService } from './ratings.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Ratings')
@Controller('api/ratings')
export class RatingsController {
  constructor(private ratingsService: RatingsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Rate a movie' })
  async rateMovie(
    @Request() req: any,
    @Body() body: { movieId: string; rating: number },
  ) {
    return this.ratingsService.rateMovie(req.user.sub, body.movieId, body.rating);
  }

  @Get('movie/:movieId')
  @ApiOperation({ summary: 'Get movie ratings' })
  async getMovieRatings(@Param('movieId') movieId: string) {
    return this.ratingsService.getMovieRatings(movieId);
  }

  @Get('user/:movieId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get user rating for movie' })
  async getUserRating(@Request() req: any, @Param('movieId') movieId: string) {
    return this.ratingsService.getUserRating(req.user.sub, movieId);
  }
}
