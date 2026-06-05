import { Controller, Get, Post, Delete, Body, UseGuards, Request, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Comments')
@Controller('api/comments')
export class CommentsController {
  constructor(private commentsService: CommentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create a comment' })
  async createComment(
    @Request() req: any,
    @Body() body: { movieId: string; content: string },
  ) {
    return this.commentsService.createComment(req.user.sub, body.movieId, body.content);
  }

  @Get('movie/:movieId')
  @ApiOperation({ summary: 'Get movie comments' })
  async getMovieComments(
    @Param('movieId') movieId: string,
    @Query('skip') skip = 0,
    @Query('take') take = 20,
  ) {
    return this.commentsService.getMovieComments(movieId, skip, take);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete comment' })
  async deleteComment(@Param('id') id: string) {
    return this.commentsService.deleteComment(id);
  }
}
