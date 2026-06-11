import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class WatchHistoryService {
  constructor(private prisma: PrismaService) {}

  async addToHistory(userId: string, movieId: string, progress: number, duration: number) {
    // Use findFirst + upsert by id to avoid the nullable composite key issue
    const existing = await this.prisma.watchHistory.findFirst({
      where: { userId, movieId },
    });

    if (existing) {
      return this.prisma.watchHistory.update({
        where: { id: existing.id },
        data: {
          progress,
          duration: duration || existing.duration,
          watchedAt: new Date(),
        },
      });
    }

    return this.prisma.watchHistory.create({
      data: { userId, movieId, progress, duration },
    });
  }

  async getUserHistory(userId: string, skip = 0, take = 20) {
    const [items, total] = await Promise.all([
      this.prisma.watchHistory.findMany({
        where: { userId },
        include: {
          movie: {
            select: {
              id: true,
              title: true,
              posterUrl: true,
              rating: true,
              duration: true,
            },
          },
        },
        orderBy: { watchedAt: 'desc' },
        skip: Number(skip),
        take: Number(take),
      }),
      this.prisma.watchHistory.count({ where: { userId } }),
    ]);

    const history = items
      .filter((h) => h.movie)
      .map((h) => ({
        id: h.movie!.id,
        title: h.movie!.title,
        posterUrl: h.movie!.posterUrl,
        rating: h.movie!.rating,
        progress: h.progress,
        duration: h.movie!.duration,
        watchedAt: h.watchedAt,
      }));

    return { history, total, skip: Number(skip), take: Number(take) };
  }

  async getContinueWatching(userId: string, limit = 10) {
    const items = await this.prisma.watchHistory.findMany({
      where: {
        userId,
        progress: { gt: 5, lt: 95 },
        movieId: { not: null },
      },
      include: {
        movie: {
          select: {
            id: true,
            title: true,
            posterUrl: true,
            duration: true,
            rating: true,
          },
        },
      },
      orderBy: { watchedAt: 'desc' },
      take: limit,
    });

    return items
      .filter((h) => h.movie)
      .map((h) => ({
        id: h.movie!.id,
        title: h.movie!.title,
        posterUrl: h.movie!.posterUrl,
        progress: h.progress,
        duration: h.movie!.duration,
        watchedAt: h.watchedAt,
      }));
  }
}
