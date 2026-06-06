import { Controller, Get, Post, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { SocialService } from './social.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Social')
@Controller('api/social')
export class SocialController {
  constructor(private socialService: SocialService) {}

  @Post('follow/:userId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Follow a user' })
  async followUser(@Request() req: any, @Param('userId') userId: string) {
    return this.socialService.followUser(req.user.sub, userId);
  }

  @Delete('follow/:userId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Unfollow a user' })
  async unfollowUser(@Request() req: any, @Param('userId') userId: string) {
    return this.socialService.unfollowUser(req.user.sub, userId);
  }

  @Get('followers')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get user followers' })
  async getFollowers(@Request() req: any) {
    return this.socialService.getFollowers(req.user.sub);
  }

  @Get('following')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get users being followed' })
  async getFollowing(@Request() req: any) {
    return this.socialService.getFollowing(req.user.sub);
  }

  @Post('share')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Share a movie' })
  async shareMovie(@Request() req: any, @Body() body: { movieId: string; platform: string; message?: string }) {
    return this.socialService.shareMovie(req.user.sub, body.movieId, body.platform, body.message);
  }

  @Post('recommend')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Recommend a movie to a user' })
  async recommendMovie(
    @Request() req: any,
    @Body() body: { movieId: string; toUserId: string; message?: string },
  ) {
    return this.socialService.recommendMovie(req.user.sub, body.movieId, body.toUserId, body.message);
  }

  @Get('recommendations')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get movie recommendations' })
  async getRecommendations(@Request() req: any) {
    return this.socialService.getRecommendations(req.user.sub);
  }

  @Post('recommendations/:id/accept')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Accept recommendation' })
  async acceptRecommendation(@Request() req: any, @Param('id') id: string) {
    return this.socialService.acceptRecommendation(id, req.user.sub);
  }

  @Post('recommendations/:id/reject')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Reject recommendation' })
  async rejectRecommendation(@Request() req: any, @Param('id') id: string) {
    return this.socialService.rejectRecommendation(id, req.user.sub);
  }
}
