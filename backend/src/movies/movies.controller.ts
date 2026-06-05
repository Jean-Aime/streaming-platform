import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Movies')
@Controller('api/movies')
export class MoviesController {
  constructor(private moviesService: MoviesService) {}

  @Get('trending')
  @ApiOperation({ summary: 'Get trending movies' })
  async getTrending(@Query('limit') limit = 10) {
    return this.moviesService.getTrending(limit);
  }

  @Get('new-releases')
  @ApiOperation({ summary: 'Get new releases' })
  async getNewReleases(@Query('limit') limit = 10) {
    return this.moviesService.getNewReleases(limit);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search movies' })
  async search(
    @Query('q') query: string,
    @Query('skip') skip = 0,
    @Query('take') take = 20,
  ) {
    return this.moviesService.searchMovies(query, skip, take);
  }

  @Get('genre/:genreId')
  @ApiOperation({ summary: 'Get movies by genre' })
  async getByGenre(
    @Param('genreId') genreId: string,
    @Query('skip') skip = 0,
    @Query('take') take = 20,
  ) {
    return this.moviesService.getByGenre(genreId, skip, take);
  }

  @Get()
  @ApiOperation({ summary: 'Get all movies (paginated)' })
  async findAll(@Query('skip') skip = 0, @Query('take') take = 20) {
    return this.moviesService.findAll(skip, take);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get movie by ID' })
  async findById(@Param('id') id: string) {
    return this.moviesService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create a new movie (Admin only)' })
  async create(@Body() createMovieDto: CreateMovieDto) {
    return this.moviesService.create(createMovieDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update movie (Admin only)' })
  async update(@Param('id') id: string, @Body() updateMovieDto: UpdateMovieDto) {
    return this.moviesService.update(id, updateMovieDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete movie (Admin only)' })
  async delete(@Param('id') id: string) {
    return this.moviesService.delete(id);
  }
}
