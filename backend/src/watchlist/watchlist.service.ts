import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class WatchlistService {
  constructor(private prisma: PrismaService) {}

  async addToWatchlist(userId: string, movieId: string) {
    // Prevent duplicates gracefully
    const existing = await this.prisma.watchlist.findFirst({
      where: { userId, movieId },
    });
    if (existing) {
      return existing;
    }

    return this.prisma.watchlist.create({
      data: { userId, movieId },
      include: {
        movie: {
          select: { id: true, title: true, posterUrl: true, rating: true, genre: true },
        },
      },
    });
  }

  async removeFromWatchlist(userId: string, movieId: string) {
    const item = await this.prisma.watchlist.findFirst({
      where: { userId, movieId },
    });

    if (!item) {
      throw new NotFoundException('Item not in watchlist');
    }

    return this.prisma.watchlist.delete({ where: { id: item.id } });
  }

  async getUserWatchlist(userId: string, skip = 0, take = 20) {
    const [items, total] = await Promise.all([
      this.prisma.watchlist.findMany({
        where: { userId },
        include: {
          movie: {
            select: {
              id: true,
              title: true,
              posterUrl: true,
              rating: true,
              genre: { select: { id: true, name: true } },
            },
          },
          series: {
            select: {
              id: true,
              title: true,
              posterUrl: true,
              rating: true,
              genre: { select: { id: true, name: true } },
            },
          },
        },
        orderBy: { addedAt: 'desc' },
        skip: Number(skip),
        take: Number(take),
      }),
      this.prisma.watchlist.count({ where: { userId } }),
    ]);

    // Flatten to a single list of content items
    const watchlist = items
      .map((item) => item.movie || item.series)
      .filter(Boolean);

    return { watchlist, total, skip: Number(skip), take: Number(take) };
  }

  async isInWatchlist(userId: string, movieId: string): Promise<boolean> {
    const item = await this.prisma.watchlist.findFirst({
      where: { userId, movieId },
    });
    return !!item;
  }
}
