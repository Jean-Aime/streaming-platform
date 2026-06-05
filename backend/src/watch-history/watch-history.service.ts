import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class WatchHistoryService {
  constructor(private prisma: PrismaService) {}

  async addToHistory(userId: string, movieId: string, progress: number, duration: number) {
    return this.prisma.watchHistory.upsert({
      where: {
        userId_movieId_seriesId: {
          userId,
          movieId,
          seriesId: '',
        },
      },
      update: { progress, duration },
      create: { userId, movieId, progress, duration },
    });
  }

  async getUserHistory(userId: string, skip = 0, take = 20) {
    return this.prisma.watchHistory.findMany({
      where: { userId },
      include: { movie: true, series: true },
      orderBy: { watchedAt: 'desc' },
      skip,
      take,
    });
  }

  async getContinueWatching(userId: string) {
    return this.prisma.watchHistory.findMany({
      where: { userId, progress: { gt: 0, lt: 100 } },
      include: { movie: true, series: true },
      orderBy: { watchedAt: 'desc' },
      take: 10,
    });
  }
}
