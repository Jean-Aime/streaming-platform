import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class RatingsService {
  constructor(private prisma: PrismaService) {}

  async rateMovie(userId: string, movieId: string, rating: number) {
    return this.prisma.rating.upsert({
      where: {
        userId_movieId_seriesId: {
          userId,
          movieId,
          seriesId: '',
        },
      },
      update: { rating },
      create: { userId, movieId, rating, seriesId: '' },
    });
  }

  async getMovieRatings(movieId: string) {
    const ratings = await this.prisma.rating.findMany({
      where: { movieId },
    });

    const avgRating = ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
      : 0;

    return {
      averageRating: Math.round(avgRating * 10) / 10,
      totalRatings: ratings.length,
      ratings,
    };
  }

  async getUserRating(userId: string, movieId: string) {
    return this.prisma.rating.findUnique({
      where: {
        userId_movieId_seriesId: {
          userId,
          movieId,
          seriesId: '',
        },
      },
    });
  }
}
