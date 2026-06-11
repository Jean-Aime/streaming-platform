import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { Roles } from '@/common/decorators/roles.decorator';

@ApiTags('Movies')
@Controller('api/movies')
export class MoviesController {
  constructor(private moviesService: MoviesService) {}

  @Get('trending')
  @ApiOperation({ summary: 'Get trending movies' })
  async getTrending(@Query('limit') limit?: string) {
    return this.moviesService.getTrending(Number(limit) || 10);
  }

  @Get('new-releases')
  @ApiOperation({ summary: 'Get new releases' })
  async getNewReleases(@Query('limit') limit?: string) {
    return this.moviesService.getNewReleases(Number(limit) || 10);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search movies' })
  async search(
    @Query('q') query: string,
    @Query('skip') skip?: string,
    @Query('take') take?: string,
  ) {
    return this.moviesService.searchMovies(query, Number(skip) || 0, Number(take) || 20);
  }

  @Get('genre/:genreId')
  @ApiOperation({ summary: 'Get movies by genre' })
  async getByGenre(
    @Param('genreId') genreId: string,
    @Query('skip') skip?: string,
    @Query('take') take?: string,
  ) {
    return this.moviesService.getByGenre(genreId, Number(skip) || 0, Number(take) || 20);
  }

  @Get()
  @ApiOperation({ summary: 'Get all movies (paginated)' })
  async findAll(@Query('skip') skip?: string, @Query('take') take?: string) {
    return this.moviesService.findAll(Number(skip) || 0, Number(take) || 20);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get movie by ID' })
  async findById(@Param('id') id: string) {
    return this.moviesService.findById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create a new movie (Admin only)' })
  async create(@Body() createMovieDto: CreateMovieDto) {
    return this.moviesService.create(createMovieDto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update movie (Admin only)' })
  async update(@Param('id') id: string, @Body() updateMovieDto: UpdateMovieDto) {
    return this.moviesService.update(id, updateMovieDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete movie (Admin only)' })
  async delete(@Param('id') id: string) {
    return this.moviesService.delete(id);
  }
}
