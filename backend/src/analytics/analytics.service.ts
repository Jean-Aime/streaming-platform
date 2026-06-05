import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const [totalUsers, totalMovies, totalViews, activeUsers] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.movie.count(),
      this.prisma.movie.aggregate({ _sum: { views: true } }),
      this.prisma.watchHistory.findMany({
        where: { watchedAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
        distinct: ['userId'],
        select: { userId: true },
      }),
    ]);

    return {
      totalUsers,
      totalMovies,
      totalViews: totalViews._sum.views || 0,
      activeUsers24h: activeUsers.length,
    };
  }

  async getTopMovies(limit = 10) {
    return this.prisma.movie.findMany({
      orderBy: { views: 'desc' },
      take: limit,
      select: {
        id: true,
        title: true,
        views: true,
        posterUrl: true,
      },
    });
  }

  async getWatchTimeStats() {
    const stats = await this.prisma.watchHistory.aggregate({
      _sum: { duration: true },
      _count: true,
    });

    return {
      totalWatchTime: stats._sum.duration || 0,
      totalSessions: stats._count,
    };
  }

  async getUserGrowth(days = 30) {
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const users = await this.prisma.user.findMany({
      where: { createdAt: { gte: startDate } },
      select: { createdAt: true },
    });

    const grouped = users.reduce((acc, user) => {
      const date = user.createdAt.toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped).map(([date, count]) => ({ date, count }));
  }
}
