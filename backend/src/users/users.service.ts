import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        avatar: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.user.update({
      where: { id },
      data: updateUserDto,
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        avatar: true,
        role: true,
        createdAt: true,
      },
    });

    return user;
  }

  async getProfile(id: string) {
    const user = await this.findById(id);
    const watchlistCount = await this.prisma.watchlist.count({
      where: { userId: id },
    });

    const watchHistoryCount = await this.prisma.watchHistory.count({
      where: { userId: id },
    });

    return {
      ...user,
      watchlistCount,
      watchHistoryCount,
    };
  }

  async getAllUsers(skip = 0, take = 10) {
    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        skip,
        take,
        select: {
          id: true,
          email: true,
          username: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count(),
    ]);

    return { users, total, skip, take };
  }

  async deactivateUser(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async activateUser(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: { isActive: true },
    });
  }

  async updatePreferences(userId: string, preferences: any) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const updatedPreferences = {
      ...user.preferences || {},
      ...preferences,
    };

    return this.prisma.user.update({
      where: { id: userId },
      data: { preferences: updatedPreferences },
      select: {
        id: true,
        email: true,
        username: true,
        preferences: true,
      },
    });
  }

  async getPreferences(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { preferences: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user.preferences || {};
  }

  async getUserStatistics(userId: string) {
    const user = await this.findById(userId);

    const [watchlistCount, watchHistoryCount, ratingsCount, commentsCount] = await Promise.all([
      this.prisma.watchlist.count({ where: { userId } }),
      this.prisma.watchHistory.count({ where: { userId } }),
      this.prisma.rating.count({ where: { userId } }),
      this.prisma.comment.count({ where: { userId } }),
    ]);

    const totalWatchTime = await this.prisma.watchHistory.aggregate({
      where: { userId },
      _sum: { duration: true },
    });

    return {
      user,
      watchlistCount,
      watchHistoryCount,
      ratingsCount,
      commentsCount,
      totalWatchTimeMinutes: (totalWatchTime._sum.duration || 0) / 60,
    };
  }

  async searchUsers(query: string, skip = 0, take = 10) {
    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where: {
          OR: [
            { username: { contains: query, mode: 'insensitive' } },
            { email: { contains: query, mode: 'insensitive' } },
            { firstName: { contains: query, mode: 'insensitive' } },
            { lastName: { contains: query, mode: 'insensitive' } },
          ],
        },
        skip,
        take,
        select: {
          id: true,
          username: true,
          email: true,
          firstName: true,
          lastName: true,
          avatar: true,
          createdAt: true,
        },
      }),
      this.prisma.user.count({
        where: {
          OR: [
            { username: { contains: query, mode: 'insensitive' } },
            { email: { contains: query, mode: 'insensitive' } },
            { firstName: { contains: query, mode: 'insensitive' } },
            { lastName: { contains: query, mode: 'insensitive' } },
          ],
        },
      }),
    ]);

    return { users, total, skip, take };
  }

  async deleteAccount(userId: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // In production, verify password before deletion
    // For now, just mark as deleted
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        isActive: false,
        email: `deleted_${userId}@deleted.local`,
        username: `deleted_${userId}`,
      },
    });
  }

  async getWatchlist(userId: string, skip = 0, take = 20) {
    const [watchlist, total] = await Promise.all([
      this.prisma.watchlist.findMany({
        where: { userId },
        skip,
        take,
        include: {
          movie: {
            select: {
              id: true,
              title: true,
              posterUrl: true,
              rating: true,
              genre: true,
            },
          },
        },
        orderBy: { addedAt: 'desc' },
      }),
      this.prisma.watchlist.count({ where: { userId } }),
    ]);

    return {
      watchlist: watchlist.map((w) => w.movie),
      total,
      skip,
      take,
    };
  }

  async getWatchHistory(userId: string, skip = 0, take = 20) {
    const [history, total] = await Promise.all([
      this.prisma.watchHistory.findMany({
        where: { userId },
        skip,
        take,
        include: {
          movie: {
            select: {
              id: true,
              title: true,
              posterUrl: true,
              rating: true,
            },
          },
        },
        orderBy: { watchedAt: 'desc' },
      }),
      this.prisma.watchHistory.count({ where: { userId } }),
    ]);

    return {
      history: history.map((h) => ({
        ...h.movie,
        progress: h.progress,
        watchedAt: h.watchedAt,
      })),
      total,
      skip,
      take,
    };
  }

  async getUserRatings(userId: string, skip = 0, take = 20) {
    const [ratings, total] = await Promise.all([
      this.prisma.rating.findMany({
        where: { userId },
        skip,
        take,
        include: {
          movie: {
            select: {
              id: true,
              title: true,
              posterUrl: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.rating.count({ where: { userId } }),
    ]);

    return {
      ratings: ratings.map((r) => ({
        movieId: r.movieId,
        movie: r.movie,
        rating: r.rating,
        createdAt: r.createdAt,
      })),
      total,
      skip,
      take,
    };
  }

  async getRecommendedForUser(userId: string, limit = 10) {
    const user = await this.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const watchHistory = await this.prisma.watchHistory.findMany({
      where: { userId },
      include: { movie: { include: { genre: true } } },
      take: 5,
    });

    if (watchHistory.length === 0) {
      return this.prisma.movie.findMany({
        where: { status: 'PUBLISHED' },
        orderBy: { views: 'desc' },
        take: limit,
      });
    }

    const genreIds = new Set<string>();
    watchHistory.forEach((item) => {
      if (item.movie?.genre) {
        item.movie.genre.forEach((g) => {
          genreIds.add(g.id);
        });
      }
    });

    return this.prisma.movie.findMany({
      where: {
        status: 'PUBLISHED',
        genre: { some: { id: { in: Array.from(genreIds) } } },
        id: { notIn: watchHistory.map((h) => h.movieId) },
      },
      orderBy: { views: 'desc' },
      take: limit,
    });
  }
}
