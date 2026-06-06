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
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Admin')
@Controller('api/admin')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
export class AdminController {
  constructor(private adminService: AdminService) {}

  // ============ MOVIES ============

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
  async getAllUsers(@Query('skip') skip = 0, @Query('take') take = 20) {
    return this.adminService.getAllUsers(skip, take);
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
}
