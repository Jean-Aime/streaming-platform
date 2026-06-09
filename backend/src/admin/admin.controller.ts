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
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/auth/guards/roles.guard';
import { Roles } from '@/auth/decorators/roles.decorator';
import { CurrentUser } from '@/auth/decorators/current-user.decorator';
import { AdminCreateMovieDto } from './dto/create-movie.dto';
import { AdminUpdateMovieDto } from './dto/update-movie.dto';
import { AdminCreateAdDto } from './dto/create-ad.dto';
import { AdminUpdateAdDto } from './dto/update-ad.dto';

@ApiTags('Admin')
@Controller('api/admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@ApiBearerAuth('access-token')
export class AdminController {
  constructor(private adminService: AdminService) {}

  // ============ MOVIES ============

  @Post('movies')
  @ApiOperation({ summary: 'Create new movie (Admin only)' })
  @ApiResponse({ status: 201, description: 'Movie created successfully' })
  async createMovie(
    @CurrentUser('sub') userId: string,
    @Body() body: AdminCreateMovieDto,
  ) {
    return this.adminService.createMovie(userId, body);
  }

  @Put('movies/:id')
  @ApiOperation({ summary: 'Update movie (Admin only)' })
  async updateMovie(
    @CurrentUser('sub') userId: string,
    @Param('id') id: string,
    @Body() body: AdminUpdateMovieDto,
  ) {
    return this.adminService.updateMovie(userId, id, body);
  }

  @Post('movies/:id/publish')
  @ApiOperation({ summary: 'Publish movie (Admin only)' })
  async publishMovie(
    @CurrentUser('sub') userId: string,
    @Param('id') id: string,
  ) {
    return this.adminService.publishMovie(userId, id);
  }

  @Post('movies/:id/unpublish')
  @ApiOperation({ summary: 'Unpublish movie (Admin only)' })
  async unpublishMovie(
    @CurrentUser('sub') userId: string,
    @Param('id') id: string,
  ) {
    return this.adminService.unpublishMovie(userId, id);
  }

  @Delete('movies/:id')
  @ApiOperation({ summary: 'Delete movie (Admin only)' })
  async deleteMovie(
    @CurrentUser('sub') userId: string,
    @Param('id') id: string,
  ) {
    return this.adminService.deleteMovie(userId, id);
  }

  // ============ USERS ============

  @Get('users')
  @ApiOperation({ summary: 'Get all users (Admin only)' })
  async getAllUsers(@Query('skip') skip = 0, @Query('take') take = 20) {
    return this.adminService.getAllUsers(skip, take);
  }

  @Post('users/:id/ban')
  @ApiOperation({ summary: 'Ban user (Admin only)' })
  async banUser(@CurrentUser('sub') userId: string, @Param('id') id: string) {
    return this.adminService.banUser(userId, id);
  }

  @Post('users/:id/unban')
  @ApiOperation({ summary: 'Unban user (Admin only)' })
  async unbanUser(@CurrentUser('sub') userId: string, @Param('id') id: string) {
    return this.adminService.unbanUser(userId, id);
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
  async getRevenueStats(@Query('days') days = 30) {
    return this.adminService.getRevenueStats(days);
  }

  @Get('content')
  @ApiOperation({ summary: 'Get content statistics (Admin only)' })
  async getContentStats() {
    return this.adminService.getContentStats();
  }

  // ============ ADS ============

  @Get('ads')
  @ApiOperation({ summary: 'Get all ads (Admin only)' })
  async getAllAds(@Query('skip') skip = 0, @Query('take') take = 20) {
    return this.adminService.getAllAds(skip, take);
  }

  @Post('ads')
  @ApiOperation({ summary: 'Create ad (Admin only)' })
  async createAd(
    @CurrentUser('sub') userId: string,
    @Body() body: AdminCreateAdDto,
  ) {
    return this.adminService.createAd(userId, body);
  }

  @Put('ads/:id')
  @ApiOperation({ summary: 'Update ad (Admin only)' })
  async updateAd(
    @CurrentUser('sub') userId: string,
    @Param('id') id: string,
    @Body() body: AdminUpdateAdDto,
  ) {
    return this.adminService.updateAd(userId, id, body);
  }

  @Delete('ads/:id')
  @ApiOperation({ summary: 'Delete ad (Admin only)' })
  async deleteAd(@CurrentUser('sub') userId: string, @Param('id') id: string) {
    return this.adminService.deleteAd(userId, id);
  }
}
