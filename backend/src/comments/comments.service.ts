import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async createComment(userId: string, movieId: string, content: string) {
    return this.prisma.comment.create({
      data: { userId, movieId, content },
      include: { user: { select: { username: true, avatar: true } } },
    });
  }

  async getMovieComments(movieId: string, skip = 0, take = 20) {
    return this.prisma.comment.findMany({
      where: { movieId },
      include: { user: { select: { username: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
      skip,
      take,
    });
  }

  async deleteComment(id: string) {
    return this.prisma.comment.delete({ where: { id } });
  }
}
