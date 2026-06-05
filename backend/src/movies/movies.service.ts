import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  async create(createMovieDto: CreateMovieDto) {
    return this.prisma.movie.create({
      data: {
        ...createMovieDto,
        genre: {
          connect: createMovieDto.genreIds?.map(id => ({ id })) || [],
        },
      },
      include: { genre: true },
    });
  }

  async findAll(skip = 0, take = 20) {
    const [movies, total] = await Promise.all([
      this.prisma.movie.findMany({
        skip,
        take,
        include: { genre: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.movie.count(),
    ]);

    return { movies, total, skip, take };
  }

  async findById(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: {
        genre: true,
        ratings: { select: { rating: true } },
        comments: { include: { user: { select: { username: true, avatar: true } } } },
      },
    });

    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    const avgRating = movie.ratings.length > 0
      ? movie.ratings.reduce((sum, r) => sum + r.rating, 0) / movie.ratings.length
      : 0;

    return {
      ...movie,
      averageRating: Math.round(avgRating * 10) / 10,
      totalRatings: movie.ratings.length,
    };
  }

  async update(id: string, updateMovieDto: UpdateMovieDto) {
    const movie = await this.prisma.movie.findUnique({ where: { id } });
    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    return this.prisma.movie.update({
      where: { id },
      data: {
        ...updateMovieDto,
        genre: updateMovieDto.genreIds ? {
          set: [],
          connect: updateMovieDto.genreIds.map(genreId => ({ id: genreId })),
        } : undefined,
      },
      include: { genre: true },
    });
  }

  async delete(id: string) {
    const movie = await this.prisma.movie.findUnique({ where: { id } });
    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    return this.prisma.movie.delete({ where: { id } });
  }

  async getTrending(limit = 10) {
    return this.prisma.movie.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { views: 'desc' },
      take: limit,
      include: { genre: true },
    });
  }

  async getNewReleases(limit = 10) {
    return this.prisma.movie.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { releaseDate: 'desc' },
      take: limit,
      include: { genre: true },
    });
  }

  async searchMovies(query: string, skip = 0, take = 20) {
    const movies = await this.prisma.movie.findMany({
      where: {
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { director: { contains: query, mode: 'insensitive' } },
        ],
        status: 'PUBLISHED',
      },
      skip,
      take,
      include: { genre: true },
    });

    const total = await this.prisma.movie.count({
      where: {
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { director: { contains: query, mode: 'insensitive' } },
        ],
        status: 'PUBLISHED',
      },
    });

    return { movies, total, skip, take };
  }

  async incrementViews(id: string) {
    return this.prisma.movie.update({
      where: { id },
      data: { views: { increment: 1 } },
    });
  }

  async getByGenre(genreId: string, skip = 0, take = 20) {
    const [movies, total] = await Promise.all([
      this.prisma.movie.findMany({
        where: {
          genre: { some: { id: genreId } },
          status: 'PUBLISHED',
        },
        skip,
        take,
        include: { genre: true },
      }),
      this.prisma.movie.count({
        where: {
          genre: { some: { id: genreId } },
          status: 'PUBLISHED',
        },
      }),
    ]);

    return { movies, total, skip, take };
  }
}
