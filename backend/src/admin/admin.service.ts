import { Injectable, BadRequestException, NotFoundException, ForbiddenException, Logger } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { StreamingService } from '@/streaming/streaming.service';

interface CreateMovieInput {
  title: string;
  description: string;
  posterUrl: string;
  bannerUrl: string;
  trailerUrl?: string;
  duration: number;
  releaseDate: string;
  director: string;
  cast: string[];
  language: string;
  subtitles: string[];
  genreIds: string[];
  categoryIds: string[];
}

interface UpdateMovieInput {
  title?: string;
  description?: string;
  posterUrl?: string;
  bannerUrl?: string;
  trailerUrl?: string;
  duration?: number;
  releaseDate?: string;
  director?: string;
  cast?: string[];
  language?: string;
  subtitles?: string[];
  status?: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
}

@Injectable()
export class AdminService {
  private readonly logger = new Logger(AdminService.name);

  constructor(
    private prisma: PrismaService,
    private streamingService: StreamingService,
  ) {}

  /**
   * Verify user is admin
   */
  private async verifyAdmin(userId: string): Promise<void> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { role: true },
    });

    if (!user || user.role !== 'ADMIN') {
      throw new ForbiddenException('Only admins can access this resource');
    }
  }

  /**
   * Get all movies for admin panel
   */
  async getAllMoviesForAdmin(skip = 0, take = 20) {
    try {
      const [movies, total] = await Promise.all([
        this.prisma.movie.findMany({
          skip: Number(skip),
          take: Number(take),
          include: { genre: { select: { id: true, name: true } } },
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.movie.count(),
      ]);
      return { movies, total, skip: Number(skip), take: Number(take) };
    } catch (error) {
      this.logger.error(`Error fetching admin movies: ${error.message}`);
      throw new BadRequestException('Failed to fetch movies');
    }
  }

  /**
   * Create new movie
   */
  async createMovie(userId: string, input: CreateMovieInput) {
    await this.verifyAdmin(userId);

    try {
      const movie = await this.prisma.movie.create({
        data: {
          title: input.title,
          description: input.description,
          posterUrl: input.posterUrl,
          bannerUrl: input.bannerUrl,
          trailerUrl: input.trailerUrl,
          duration: input.duration,
          releaseDate: new Date(input.releaseDate),
          director: input.director,
          cast: input.cast,
          language: input.language,
          subtitles: input.subtitles,
          status: 'DRAFT',
          genre: {
            connect: input.genreIds.map((id) => ({ id })),
          },
        },
        include: {
          genre: true,
        },
      });

      this.logger.log(`Movie created: ${movie.id}`);
      return movie;
    } catch (error) {
      this.logger.error(`Error creating movie: ${error.message}`);
      throw new BadRequestException('Failed to create movie');
    }
  }

  /**
   * Update movie
   */
  async updateMovie(userId: string, movieId: string, input: UpdateMovieInput) {
    await this.verifyAdmin(userId);

    try {
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
      });

      if (!movie) {
        throw new NotFoundException('Movie not found');
      }

      const updated = await this.prisma.movie.update({
        where: { id: movieId },
        data: {
          title: input.title,
          description: input.description,
          posterUrl: input.posterUrl,
          bannerUrl: input.bannerUrl,
          trailerUrl: input.trailerUrl,
          duration: input.duration,
          releaseDate: input.releaseDate ? new Date(input.releaseDate) : undefined,
          director: input.director,
          cast: input.cast,
          language: input.language,
          subtitles: input.subtitles,
          status: input.status,
        },
        include: {
          genre: true,
        },
      });

      this.logger.log(`Movie updated: ${movieId}`);
      return updated;
    } catch (error) {
      this.logger.error(`Error updating movie: ${error.message}`);
      throw new BadRequestException('Failed to update movie');
    }
  }

  /**
   * Publish movie (make it visible)
   */
  async publishMovie(userId: string, movieId: string) {
    await this.verifyAdmin(userId);

    try {
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
      });

      if (!movie) {
        throw new NotFoundException('Movie not found');
      }

      // Allow publishing even without Bunny Stream — video can be added later
      const updated = await this.prisma.movie.update({
        where: { id: movieId },
        data: { status: 'PUBLISHED' },
      });

      this.logger.log(`Movie published: ${movieId}`);
      return updated;
    } catch (error) {
      this.logger.error(`Error publishing movie: ${error.message}`);
      throw new BadRequestException('Failed to publish movie');
    }
  }

  /**
   * Unpublish movie (hide it)
   */
  async unpublishMovie(userId: string, movieId: string) {
    await this.verifyAdmin(userId);

    try {
      const updated = await this.prisma.movie.update({
        where: { id: movieId },
        data: { status: 'DRAFT' },
      });

      this.logger.log(`Movie unpublished: ${movieId}`);
      return updated;
    } catch (error) {
      this.logger.error(`Error unpublishing movie: ${error.message}`);
      throw new BadRequestException('Failed to unpublish movie');
    }
  }

  /**
   * Delete movie
   */
  async deleteMovie(userId: string, movieId: string) {
    await this.verifyAdmin(userId);

    try {
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
      });

      if (!movie) {
        throw new NotFoundException('Movie not found');
      }

      // Delete from Bunny Stream if exists
      if (movie.bunnyStreamId) {
        await this.streamingService.deleteMovieStream(movieId);
      }

      // Delete from database
      await this.prisma.movie.delete({
        where: { id: movieId },
      });

      this.logger.log(`Movie deleted: ${movieId}`);
      return { success: true, message: 'Movie deleted successfully' };
    } catch (error) {
      this.logger.error(`Error deleting movie: ${error.message}`);
      throw new BadRequestException('Failed to delete movie');
    }
  }

  /**
   * Get all users (admin only)
   */
  async getAllUsers(skip = 0, take = 20) {
    try {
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
    } catch (error) {
      this.logger.error(`Error fetching users: ${error.message}`);
      throw new BadRequestException('Failed to fetch users');
    }
  }

  /**
   * Ban user
   */
  async banUser(userId: string, targetUserId: string) {
    await this.verifyAdmin(userId);

    try {
      const user = await this.prisma.user.findUnique({
        where: { id: targetUserId },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      const updated = await this.prisma.user.update({
        where: { id: targetUserId },
        data: { isActive: false },
        select: {
          id: true,
          email: true,
          username: true,
          isActive: true,
        },
      });

      this.logger.log(`User banned: ${targetUserId}`);
      return updated;
    } catch (error) {
      this.logger.error(`Error banning user: ${error.message}`);
      throw new BadRequestException('Failed to ban user');
    }
  }

  /**
   * Unban user
   */
  async unbanUser(userId: string, targetUserId: string) {
    await this.verifyAdmin(userId);

    try {
      const updated = await this.prisma.user.update({
        where: { id: targetUserId },
        data: { isActive: true },
        select: {
          id: true,
          email: true,
          username: true,
          isActive: true,
        },
      });

      this.logger.log(`User unbanned: ${targetUserId}`);
      return updated;
    } catch (error) {
      this.logger.error(`Error unbanning user: ${error.message}`);
      throw new BadRequestException('Failed to unban user');
    }
  }

  /**
   * Get platform statistics
   */
  async getStats() {
    try {
      const [totalUsers, totalMovies, totalReviews, activeSubscriptions] = await Promise.all([
        this.prisma.user.count(),
        this.prisma.movie.count(),
        this.prisma.review.count(),
        this.prisma.subscription.count({
          where: { status: 'active' },
        }),
      ]);

      const totalRevenue = await this.prisma.invoice.aggregate({
        _sum: { amount: true },
      });

      return {
        totalUsers,
        totalMovies,
        totalReviews,
        totalRevenue: totalRevenue._sum.amount || 0,
        activeSubscriptions,
      };
    } catch (error) {
      this.logger.error(`Error fetching stats: ${error.message}`);
      throw new BadRequestException('Failed to fetch statistics');
    }
  }

  /**
   * Get dashboard statistics
   */
  async getDashboardStats() {
    try {
      const [totalUsers, totalMovies, totalViews, activeUsers, totalRevenue] = await Promise.all([
        this.prisma.user.count(),
        this.prisma.movie.count(),
        this.prisma.movie.aggregate({ _sum: { views: true } }),
        this.prisma.watchHistory.findMany({
          where: { watchedAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
          distinct: ['userId'],
          select: { userId: true },
        }),
        this.prisma.ad.aggregate({
          _sum: { impressions: true },
        }),
      ]);

      return {
        totalUsers,
        totalMovies,
        totalViews: totalViews._sum.views || 0,
        activeUsers24h: activeUsers.length,
        totalImpressions: totalRevenue._sum.impressions || 0,
      };
    } catch (error) {
      this.logger.error(`Error fetching dashboard stats: ${error.message}`);
      throw new BadRequestException('Failed to fetch statistics');
    }
  }

  /**
   * Get revenue statistics
   */
  async getRevenueStats(days = 30) {
    try {
      const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

      const ads = await this.prisma.ad.findMany({
        where: { createdAt: { gte: startDate } },
        select: {
          createdAt: true,
          impressions: true,
          clicks: true,
        },
      });

      const grouped = ads.reduce(
        (acc, ad) => {
          const date = ad.createdAt.toISOString().split('T')[0];
          if (!acc[date]) {
            acc[date] = { impressions: 0, clicks: 0 };
          }
          acc[date].impressions += ad.impressions;
          acc[date].clicks += ad.clicks;
          return acc;
        },
        {} as Record<string, { impressions: number; clicks: number }>,
      );

      return Object.entries(grouped).map(([date, stats]) => ({
        date,
        ...stats,
        ctr: stats.impressions > 0 ? ((stats.clicks / stats.impressions) * 100).toFixed(2) : 0,
      }));
    } catch (error) {
      this.logger.error(`Error fetching revenue stats: ${error.message}`);
      throw new BadRequestException('Failed to fetch revenue statistics');
    }
  }

  /**
   * Get content statistics
   */
  async getContentStats() {
    try {
      const [movies, series, categories, genres] = await Promise.all([
        this.prisma.movie.count(),
        this.prisma.series.count(),
        this.prisma.category.count(),
        this.prisma.genre.count(),
      ]);

      const publishedMovies = await this.prisma.movie.count({
        where: { status: 'PUBLISHED' },
      });

      const draftMovies = movies - publishedMovies;

      return {
        totalMovies: movies,
        publishedMovies,
        draftMovies,
        totalSeries: series,
        totalCategories: categories,
        totalGenres: genres,
      };
    } catch (error) {
      this.logger.error(`Error fetching content stats: ${error.message}`);
      throw new BadRequestException('Failed to fetch content statistics');
    }
  }

  /**
   * Get all ads
   */
  async getAllAds(skip = 0, take = 20) {
    try {
      const [ads, total] = await Promise.all([
        this.prisma.ad.findMany({
          skip,
          take,
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.ad.count(),
      ]);

      return { ads, total, skip, take };
    } catch (error) {
      this.logger.error(`Error fetching ads: ${error.message}`);
      throw new BadRequestException('Failed to fetch ads');
    }
  }

  /**
   * Create ad
   */
  async createAd(
    userId: string,
    data: {
      title: string;
      description: string;
      imageUrl: string;
      videoUrl?: string;
      targetUrl: string;
      placement: string;
      startDate: string;
      endDate: string;
    },
  ) {
    await this.verifyAdmin(userId);

    try {
      const ad = await this.prisma.ad.create({
        data: {
          title: data.title,
          description: data.description,
          imageUrl: data.imageUrl,
          videoUrl: data.videoUrl,
          targetUrl: data.targetUrl,
          placement: data.placement as 'PRE_ROLL' | 'MID_ROLL' | 'POST_ROLL' | 'BANNER' | 'SIDEBAR',
          startDate: new Date(data.startDate),
          endDate: new Date(data.endDate),
          status: 'ACTIVE',
        },
      });

      this.logger.log(`Ad created: ${ad.id}`);
      return ad;
    } catch (error) {
      this.logger.error(`Error creating ad: ${error.message}`);
      throw new BadRequestException('Failed to create ad');
    }
  }

  /**
   * Update ad
   */
  async updateAd(userId: string, adId: string, data: any) {
    await this.verifyAdmin(userId);

    try {
      const ad = await this.prisma.ad.findUnique({
        where: { id: adId },
      });

      if (!ad) {
        throw new NotFoundException('Ad not found');
      }

      const updated = await this.prisma.ad.update({
        where: { id: adId },
        data,
      });

      this.logger.log(`Ad updated: ${adId}`);
      return updated;
    } catch (error) {
      this.logger.error(`Error updating ad: ${error.message}`);
      throw new BadRequestException('Failed to update ad');
    }
  }

  /**
   * Delete ad
   */
  async deleteAd(userId: string, adId: string) {
    await this.verifyAdmin(userId);

    try {
      const ad = await this.prisma.ad.findUnique({
        where: { id: adId },
      });

      if (!ad) {
        throw new NotFoundException('Ad not found');
      }

      await this.prisma.ad.delete({
        where: { id: adId },
      });

      this.logger.log(`Ad deleted: ${adId}`);
      return { success: true, message: 'Ad deleted successfully' };
    } catch (error) {
      this.logger.error(`Error deleting ad: ${error.message}`);
      throw new BadRequestException('Failed to delete ad');
    }
  }
}
