import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class WatchlistService {
  constructor(private prisma: PrismaService) {}

  async addToWatchlist(userId: string, movieId: string) {
    return this.prisma.watchlist.create({
      data: { userId, movieId },
      include: { movie: true },
    });
  }

  async removeFromWatchlist(userId: string, movieId: string) {
    return this.prisma.watchlist.delete({
      where: {
        userId_movieId_seriesId: {
          userId,
          movieId,
          seriesId: '',
        },
      },
    });
  }

  async getUserWatchlist(userId: string, skip = 0, take = 20) {
    return this.prisma.watchlist.findMany({
      where: { userId },
      include: { movie: true, series: true },
      orderBy: { addedAt: 'desc' },
      skip,
      take,
    });
  }

  async isInWatchlist(userId: string, movieId: string) {
    const item = await this.prisma.watchlist.findUnique({
      where: {
        userId_movieId_seriesId: {
          userId,
          movieId,
          seriesId: '',
        },
      },
    });
    return !!item;
  }
}
