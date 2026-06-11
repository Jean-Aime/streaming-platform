import {
  Controller, Get, Post, Put, Delete,
  Body, Param, Query, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { SeriesService } from './series.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { Roles } from '@/common/decorators/roles.decorator';

@ApiTags('Series')
@Controller('api/series')
export class SeriesController {
  constructor(private seriesService: SeriesService) {}

  // ── PUBLIC ────────────────────────────────────────────────────────────

  @Get('trending')
  @ApiOperation({ summary: 'Get trending series' })
  async getTrending(@Query('limit') limit?: string) {
    return this.seriesService.getTrending(Number(limit) || 10);
  }

  @Get('new-releases')
  @ApiOperation({ summary: 'Get new series releases' })
  async getNewReleases(@Query('limit') limit?: string) {
    return this.seriesService.getNewReleases(Number(limit) || 10);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search series' })
  async search(
    @Query('q') query: string,
    @Query('skip') skip?: string,
    @Query('take') take?: string,
  ) {
    return this.seriesService.search(query, Number(skip) || 0, Number(take) || 20);
  }

  @Get()
  @ApiOperation({ summary: 'Get all series (paginated)' })
  async findAll(@Query('skip') skip?: string, @Query('take') take?: string) {
    return this.seriesService.findAll(Number(skip) || 0, Number(take) || 20);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get series by ID with seasons and episodes' })
  async findById(@Param('id') id: string) {
    return this.seriesService.findById(id);
  }

  // ── SEASONS (public read) ─────────────────────────────────────────────

  @Get(':id/seasons')
  @ApiOperation({ summary: 'Get seasons for a series' })
  async getSeasons(@Param('id') id: string) {
    return this.seriesService.getSeasons(id);
  }

  @Get(':id/seasons/:seasonNumber/episodes')
  @ApiOperation({ summary: 'Get episodes for a season' })
  async getEpisodesBySeason(
    @Param('id') id: string,
    @Param('seasonNumber') seasonNumber: string,
  ) {
    return this.seriesService.getEpisodesBySeason(id, Number(seasonNumber));
  }

  // ── ADMIN: SERIES CRUD ───────────────────────────────────────────────

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create series (Admin only)' })
  async createSeries(@Body() body: any) {
    return this.seriesService.createSeries(body);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update series (Admin only)' })
  async updateSeries(@Param('id') id: string, @Body() body: any) {
    return this.seriesService.updateSeries(id, body);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete series (Admin only)' })
  async deleteSeries(@Param('id') id: string) {
    return this.seriesService.deleteSeries(id);
  }

  @Post(':id/publish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Publish series (Admin only)' })
  async publishSeries(@Param('id') id: string) {
    return this.seriesService.publishSeries(id);
  }

  @Post(':id/unpublish')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Unpublish series (Admin only)' })
  async unpublishSeries(@Param('id') id: string) {
    return this.seriesService.unpublishSeries(id);
  }

  // ── ADMIN: SEASON CRUD ──────────────────────────────────────────────

  @Post(':id/seasons')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Add a season (Admin only)' })
  async createSeason(@Param('id') id: string, @Body() body: any) {
    return this.seriesService.createSeason(id, body);
  }

  @Put(':id/seasons/:seasonId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update a season (Admin only)' })
  async updateSeason(
    @Param('id') _id: string,
    @Param('seasonId') seasonId: string,
    @Body() body: any,
  ) {
    return this.seriesService.updateSeason(seasonId, body);
  }

  @Delete(':id/seasons/:seasonId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete a season (Admin only)' })
  async deleteSeason(@Param('seasonId') seasonId: string) {
    return this.seriesService.deleteSeason(seasonId);
  }

  // ── ADMIN: EPISODE CRUD ─────────────────────────────────────────────

  @Post(':id/episodes')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Add an episode (Admin only)' })
  async createEpisode(@Param('id') id: string, @Body() body: any) {
    return this.seriesService.createEpisode(id, body);
  }

  @Put(':id/episodes/:episodeId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update an episode (Admin only)' })
  async updateEpisode(
    @Param('id') _id: string,
    @Param('episodeId') episodeId: string,
    @Body() body: any,
  ) {
    return this.seriesService.updateEpisode(episodeId, body);
  }

  @Delete(':id/episodes/:episodeId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete an episode (Admin only)' })
  async deleteEpisode(@Param('episodeId') episodeId: string) {
    return this.seriesService.deleteEpisode(episodeId);
  }
}
