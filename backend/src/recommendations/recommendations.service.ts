import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class RecommendationsService {
  private readonly logger = new Logger(RecommendationsService.name);

  constructor(private prisma: PrismaService) {}

  /**
   * Get personalized recommendations for user
   */
  async getRecommendations(userId: string, limit = 10) {
    try {
      // Get user's watch history
      const watchHistory = await this.prisma.watchHistory.findMany({
        where: { userId },
        include: { movie: { include: { genre: true } } },
        orderBy: { watchedAt: 'desc' },
        take: 5,
      });

      if (watchHistory.length === 0) {
        // Return trending movies if no watch history
        return this.prisma.movie.findMany({
          where: { status: 'PUBLISHED' },
          orderBy: { views: 'desc' },
          take: limit,
          include: { genre: true },
        });
      }

      // Get genres from watched movies
      const genreIds = new Set<string>();
      watchHistory.forEach((item) => {
        if (item.movie?.genre) {
          item.movie.genre.forEach((g) => {
            genreIds.add(g.id);
          });
        }
      });

      // Get similar movies based on genres
      const recommendations = await this.prisma.movie.findMany({
        where: {
          status: 'PUBLISHED',
          genre: {
            some: {
              id: { in: Array.from(genreIds) },
            },
          },
          id: {
            notIn: watchHistory.map((h) => h.movieId).filter((id) => id !== null) as string[],
          },
        },
        orderBy: { views: 'desc' },
        take: limit,
        include: { genre: true },
      });

      return recommendations;
    } catch (error) {
      this.logger.error(`Error getting recommendations: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get trending movies
   */
  async getTrendingMovies(limit = 10) {
    try {
      const trendingMovies = await this.prisma.movie.findMany({
        where: { status: 'PUBLISHED' },
        orderBy: { views: 'desc' },
        take: limit,
        include: { genre: true },
      });

      return trendingMovies;
    } catch (error) {
      this.logger.error(`Error getting trending movies: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get movies by genre
   */
  async getMoviesByGenre(genreId: string, limit = 10) {
    try {
      const movies = await this.prisma.movie.findMany({
        where: {
          status: 'PUBLISHED',
          genre: {
            some: { id: genreId },
          },
        },
        orderBy: { views: 'desc' },
        take: limit,
        include: { genre: true },
      });

      return movies;
    } catch (error) {
      this.logger.error(`Error getting movies by genre: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get similar movies
   */
  async getSimilarMovies(movieId: string, limit = 10) {
    try {
      const movie = await this.prisma.movie.findUnique({
        where: { id: movieId },
        include: { genre: true },
      });

      if (!movie) {
        return [];
      }

      const genreIds = movie.genre.map((g) => g.id);

      const similarMovies = await this.prisma.movie.findMany({
        where: {
          status: 'PUBLISHED',
          id: { not: movieId },
          genre: {
            some: {
              id: { in: genreIds },
            },
          },
        },
        orderBy: { views: 'desc' },
        take: limit,
        include: { genre: true },
      });

      return similarMovies;
    } catch (error) {
      this.logger.error(`Error getting similar movies: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get new releases
   */
  async getNewReleases(limit = 10) {
    try {
      const newReleases = await this.prisma.movie.findMany({
        where: { status: 'PUBLISHED' },
        orderBy: { releaseDate: 'desc' },
        take: limit,
        include: { genre: true },
      });

      return newReleases;
    } catch (error) {
      this.logger.error(`Error getting new releases: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get top rated movies
   */
  async getTopRatedMovies(limit = 10) {
    try {
      const topRated = await this.prisma.movie.findMany({
        where: { status: 'PUBLISHED' },
        orderBy: { rating: 'desc' },
        take: limit,
        include: { genre: true },
      });

      return topRated;
    } catch (error) {
      this.logger.error(`Error getting top rated movies: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get recommendations based on user ratings
   */
  async getRecommendationsByRatings(userId: string, limit = 10) {
    try {
      const userRatings = await this.prisma.rating.findMany({
        where: { userId },
        include: { movie: { include: { genre: true } } },
        orderBy: { createdAt: 'desc' },
        take: 10,
      });

      if (userRatings.length === 0) {
        return this.getTrendingMovies(limit);
      }

      const highRatedMovies = userRatings
        .filter((r) => r.rating >= 4)
        .map((r) => r.movie)
        .filter((m) => m !== null);

      const genreIds = new Set<string>();
      highRatedMovies.forEach((movie) => {
        if (movie?.genre) {
          movie.genre.forEach((g) => {
            genreIds.add(g.id);
          });
        }
      });

      const recommendations = await this.prisma.movie.findMany({
        where: {
          status: 'PUBLISHED',
          genre: { some: { id: { in: Array.from(genreIds) } } },
          id: { notIn: highRatedMovies.filter(m => m !== null).map((m) => m!.id) },
        },
        orderBy: { rating: 'desc' },
        take: limit,
        include: { genre: true },
      });

      return recommendations;
    } catch (error) {
      this.logger.error(`Error getting rating-based recommendations: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get collaborative recommendations (users who watched similar movies)
   */
  async getCollaborativeRecommendations(userId: string, limit = 10) {
    try {
      const userWatchHistory = await this.prisma.watchHistory.findMany({
        where: { userId },
        select: { movieId: true },
      });

      if (userWatchHistory.length === 0) {
        return this.getTrendingMovies(limit);
      }

      const watchedMovieIds = userWatchHistory.map((w) => w.movieId).filter((id): id is string => id !== null);

      const similarUsers = await this.prisma.watchHistory.findMany({
        where: {
          userId: { not: userId },
          movieId: { in: watchedMovieIds },
        },
        select: { userId: true },
        distinct: ['userId'],
        take: 10,
      });

      if (similarUsers.length === 0) {
        return this.getTrendingMovies(limit);
      }

      const similarUserIds = similarUsers.map((u) => u.userId);

      const recommendations = await this.prisma.movie.findMany({
        where: {
          status: 'PUBLISHED',
          watchHistory: {
            some: { userId: { in: similarUserIds } },
          },
          id: { notIn: watchedMovieIds.filter((id): id is string => id !== null) },
        },
        orderBy: { views: 'desc' },
        take: limit,
        include: { genre: true },
      });

      return recommendations;
    } catch (error) {
      this.logger.error(`Error getting collaborative recommendations: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get personalized recommendations combining multiple strategies
   */
  async getAdvancedRecommendations(userId: string, limit = 10) {
    try {
      const [genreBasedRecs, ratingBasedRecs, collaborativeRecs] = await Promise.all([
        this.getRecommendations(userId, Math.ceil(limit / 3)),
        this.getRecommendationsByRatings(userId, Math.ceil(limit / 3)),
        this.getCollaborativeRecommendations(userId, Math.ceil(limit / 3)),
      ]);

      const movieMap = new Map<string, any>();
      const addMovies = (movies: any[]) => {
        movies.forEach((movie) => {
          if (!movieMap.has(movie.id)) {
            movieMap.set(movie.id, movie);
          }
        });
      };

      addMovies(genreBasedRecs);
      addMovies(ratingBasedRecs);
      addMovies(collaborativeRecs);

      const recommendations = Array.from(movieMap.values()).slice(0, limit);
      return recommendations;
    } catch (error) {
      this.logger.error(`Error getting advanced recommendations: ${error.message}`);
      throw error;
    }
  }
}
