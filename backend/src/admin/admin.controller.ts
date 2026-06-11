import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AdminService } from './admin.service';
import { SeriesService } from '@/series/series.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/common/guards/roles.guard';
import { Roles } from '@/common/decorators/roles.decorator';

@ApiTags('Admin')
@Controller('api/admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@ApiBearerAuth('access-token')
export class AdminController {
  constructor(
    private adminService: AdminService,
    private seriesService: SeriesService,
  ) {}

  // ============ MOVIES ============
  @Get('movies')
  @ApiOperation({ summary: 'Get all movies for admin (Admin only)' })
  async getMovies(@Query('skip') skip?: string, @Query('take') take?: string) {
    return this.adminService.getAllMoviesForAdmin(Number(skip) || 0, Number(take) || 20);
  }

  @Post('movies')
  @ApiOperation({ summary: 'Create new movie (Admin only)' })
  @ApiResponse({ status: 201, description: 'Movie created successfully' })
  async createMovie(@Request() req: any, @Body() body: any) {
    if (!body.title || !body.description || !body.duration) {
      throw new BadRequestException('Missing required fields');
    }
    return this.adminService.createMovie(req.user.sub, body);
  }

  @Put('movies/:id')
  @ApiOperation({ summary: 'Update movie (Admin only)' })
  async updateMovie(@Request() req: any, @Param('id') id: string, @Body() body: any) {
    return this.adminService.updateMovie(req.user.sub, id, body);
  }

  @Post('movies/:id/publish')
  @ApiOperation({ summary: 'Publish movie (Admin only)' })
  async publishMovie(@Request() req: any, @Param('id') id: string) {
    return this.adminService.publishMovie(req.user.sub, id);
  }

  @Post('movies/:id/unpublish')
  @ApiOperation({ summary: 'Unpublish movie (Admin only)' })
  async unpublishMovie(@Request() req: any, @Param('id') id: string) {
    return this.adminService.unpublishMovie(req.user.sub, id);
  }

  @Delete('movies/:id')
  @ApiOperation({ summary: 'Delete movie (Admin only)' })
  async deleteMovie(@Request() req: any, @Param('id') id: string) {
    return this.adminService.deleteMovie(req.user.sub, id);
  }

  // ============ USERS ============

  @Get('users')
  @ApiOperation({ summary: 'Get all users (Admin only)' })
  async getAllUsers(@Query('skip') skip?: string, @Query('take') take?: string) {
    return this.adminService.getAllUsers(Number(skip) || 0, Number(take) || 20);
  }

  @Post('users/:id/ban')
  @ApiOperation({ summary: 'Ban user (Admin only)' })
  async banUser(@Request() req: any, @Param('id') id: string) {
    return this.adminService.banUser(req.user.sub, id);
  }

  @Post('users/:id/unban')
  @ApiOperation({ summary: 'Unban user (Admin only)' })
  async unbanUser(@Request() req: any, @Param('id') id: string) {
    return this.adminService.unbanUser(req.user.sub, id);
  }

  // ============ ANALYTICS ============

  @Get('stats')
  @ApiOperation({ summary: 'Get platform statistics (Admin only)' })
  async getStats() {
    return this.adminService.getStats();
  }

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics (Admin only)' })
  async getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  @Get('revenue')
  @ApiOperation({ summary: 'Get revenue statistics (Admin only)' })
  async getRevenueStats(@Query('days') days?: string) {
    return this.adminService.getRevenueStats(Number(days) || 30);
  }

  @Get('content')
  @ApiOperation({ summary: 'Get content statistics (Admin only)' })
  async getContentStats() {
    return this.adminService.getContentStats();
  }

  // ============ ADS ============

  @Get('ads')
  @ApiOperation({ summary: 'Get all ads (Admin only)' })
  async getAllAds(@Query('skip') skip?: string, @Query('take') take?: string) {
    return this.adminService.getAllAds(Number(skip) || 0, Number(take) || 20);
  }

  @Post('ads')
  @ApiOperation({ summary: 'Create ad (Admin only)' })
  async createAd(@Request() req: any, @Body() body: any) {
    if (!body.title || !body.imageUrl || !body.targetUrl) {
      throw new BadRequestException('Missing required fields');
    }
    return this.adminService.createAd(req.user.sub, body);
  }

  @Put('ads/:id')
  @ApiOperation({ summary: 'Update ad (Admin only)' })
  async updateAd(@Request() req: any, @Param('id') id: string, @Body() body: any) {
    return this.adminService.updateAd(req.user.sub, id, body);
  }

  @Delete('ads/:id')
  @ApiOperation({ summary: 'Delete ad (Admin only)' })
  async deleteAd(@Request() req: any, @Param('id') id: string) {
    return this.adminService.deleteAd(req.user.sub, id);
  }

  // ============ SERIES (Admin) ============

  @Get('series')
  @ApiOperation({ summary: 'Get all series for admin' })
  async getAllSeries(@Query('skip') skip?: string, @Query('take') take?: string) {
    return this.seriesService.findAll(Number(skip) || 0, Number(take) || 50);
  }

  @Post('series')
  @ApiOperation({ summary: 'Create series (Admin only)' })
  async createSeries(@Body() body: any) {
    return this.seriesService.createSeries(body);
  }

  @Put('series/:id')
  @ApiOperation({ summary: 'Update series (Admin only)' })
  async updateSeries(@Param('id') id: string, @Body() body: any) {
    return this.seriesService.updateSeries(id, body);
  }

  @Delete('series/:id')
  @ApiOperation({ summary: 'Delete series (Admin only)' })
  async deleteSeries(@Param('id') id: string) {
    return this.seriesService.deleteSeries(id);
  }

  @Post('series/:id/publish')
  @ApiOperation({ summary: 'Publish series (Admin only)' })
  async publishSeries(@Param('id') id: string) {
    return this.seriesService.publishSeries(id);
  }

  @Post('series/:id/unpublish')
  @ApiOperation({ summary: 'Unpublish series (Admin only)' })
  async unpublishSeries(@Param('id') id: string) {
    return this.seriesService.unpublishSeries(id);
  }

  // ── Seasons ──
  @Post('series/:id/seasons')
  @ApiOperation({ summary: 'Add a season (Admin only)' })
  async createSeason(@Param('id') id: string, @Body() body: any) {
    return this.seriesService.createSeason(id, body);
  }

  @Put('series/:id/seasons/:seasonId')
  @ApiOperation({ summary: 'Update a season (Admin only)' })
  async updateSeason(@Param('seasonId') seasonId: string, @Body() body: any) {
    return this.seriesService.updateSeason(seasonId, body);
  }

  @Delete('series/:id/seasons/:seasonId')
  @ApiOperation({ summary: 'Delete a season (Admin only)' })
  async deleteSeason(@Param('seasonId') seasonId: string) {
    return this.seriesService.deleteSeason(seasonId);
  }

  // ── Episodes ──
  @Post('series/:id/episodes')
  @ApiOperation({ summary: 'Add an episode (Admin only)' })
  async createEpisode(@Param('id') id: string, @Body() body: any) {
    return this.seriesService.createEpisode(id, body);
  }

  @Put('series/:id/episodes/:episodeId')
  @ApiOperation({ summary: 'Update an episode (Admin only)' })
  async updateEpisode(@Param('episodeId') episodeId: string, @Body() body: any) {
    return this.seriesService.updateEpisode(episodeId, body);
  }

  @Delete('series/:id/episodes/:episodeId')
  @ApiOperation({ summary: 'Delete an episode (Admin only)' })
  async deleteEpisode(@Param('episodeId') episodeId: string) {
    return this.seriesService.deleteEpisode(episodeId);
  }
}
