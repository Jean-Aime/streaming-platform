import { Controller, Get, Param, Query, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RecommendationsService } from './recommendations.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Recommendations')
@Controller('api/recommendations')
export class RecommendationsController {
  constructor(private recommendationsService: RecommendationsService) {}

  @Get('personalized')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get personalized recommendations' })
  async getRecommendations(@Req() req: any, @Query('limit') limit = 10) {
    return this.recommendationsService.getRecommendations(req.user.sub, limit);
  }

  @Get('trending')
  @ApiOperation({ summary: 'Get trending movies' })
  async getTrendingMovies(@Query('limit') limit = 10) {
    return this.recommendationsService.getTrendingMovies(limit);
  }

  @Get('new-releases')
  @ApiOperation({ summary: 'Get new releases' })
  async getNewReleases(@Query('limit') limit = 10) {
    return this.recommendationsService.getNewReleases(limit);
  }

  @Get('top-rated')
  @ApiOperation({ summary: 'Get top rated movies' })
  async getTopRatedMovies(@Query('limit') limit = 10) {
    return this.recommendationsService.getTopRatedMovies(limit);
  }

  @Get('genre/:genreId')
  @ApiOperation({ summary: 'Get movies by genre' })
  async getMoviesByGenre(@Param('genreId') genreId: string, @Query('limit') limit = 10) {
    return this.recommendationsService.getMoviesByGenre(genreId, limit);
  }

  @Get('similar/:movieId')
  @ApiOperation({ summary: 'Get similar movies' })
  async getSimilarMovies(@Param('movieId') movieId: string, @Query('limit') limit = 10) {
    return this.recommendationsService.getSimilarMovies(movieId, limit);
  }
}
