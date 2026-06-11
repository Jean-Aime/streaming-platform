import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class SeriesService {
  constructor(private prisma: PrismaService) {}

  // ── PUBLIC READ ─────────────────────────────────────────────────────────

  async findAll(skip = 0, take = 20) {
    const [series, total] = await Promise.all([
      this.prisma.series.findMany({
        skip,
        take,
        include: {
          genre: { select: { id: true, name: true } },
          seasons: { select: { id: true, seasonNumber: true } },
          _count: { select: { episodes: true, seasons: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.series.count(),
    ]);
    return { series, total, skip, take };
  }

  async findById(id: string) {
    const series = await this.prisma.series.findUnique({
      where: { id },
      include: {
        genre: { select: { id: true, name: true } },
        seasons: {
          orderBy: { seasonNumber: 'asc' },
          include: {
            episodes: {
              orderBy: { episodeNumber: 'asc' },
              select: {
                id: true, title: true, description: true,
                episodeNumber: true, seasonNumber: true,
                duration: true, releaseDate: true,
                thumbnailUrl: true, hlsUrl: true,
                bunnyStreamUrl: true, status: true,
              },
            },
          },
        },
        ratings: { select: { rating: true } },
        _count: { select: { episodes: true, seasons: true } },
      },
    });

    if (!series) throw new NotFoundException('Series not found');

    const avgRating = series.ratings.length > 0
      ? series.ratings.reduce((s, r) => s + r.rating, 0) / series.ratings.length
      : 0;

    return {
      ...series,
      averageRating: Math.round(avgRating * 10) / 10,
      totalRatings: series.ratings.length,
    };
  }

  async getTrending(limit = 10) {
    return this.prisma.series.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { views: 'desc' },
      take: limit,
      include: { genre: { select: { id: true, name: true } } },
    });
  }

  async getNewReleases(limit = 10) {
    return this.prisma.series.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { releaseDate: 'desc' },
      take: limit,
      include: { genre: { select: { id: true, name: true } } },
    });
  }

  async search(query: string, skip = 0, take = 20) {
    const where = {
      OR: [
        { title: { contains: query, mode: 'insensitive' as const } },
        { description: { contains: query, mode: 'insensitive' as const } },
        { director: { contains: query, mode: 'insensitive' as const } },
      ],
      status: 'PUBLISHED' as const,
    };
    const [series, total] = await Promise.all([
      this.prisma.series.findMany({
        where, skip, take,
        include: { genre: { select: { id: true, name: true } } },
      }),
      this.prisma.series.count({ where }),
    ]);
    return { series, total, skip, take };
  }

  // ── ADMIN CRUD ──────────────────────────────────────────────────────────

  async createSeries(data: {
    title: string; originalTitle?: string; description: string;
    posterUrl: string; bannerUrl: string; trailerUrl?: string;
    director: string; cast?: string[]; language?: string;
    country?: string; ageRating?: string; releaseDate: string;
    releaseYear?: number; genreIds?: string[];
    seriesStatus?: string; isFeatured?: boolean;
    isTrending?: boolean; isRecommended?: boolean;
  }) {
    return this.prisma.series.create({
      data: {
        title: data.title,
        originalTitle: data.originalTitle,
        description: data.description,
        posterUrl: data.posterUrl,
        bannerUrl: data.bannerUrl,
        trailerUrl: data.trailerUrl,
        director: data.director,
        cast: data.cast ?? [],
        language: data.language ?? 'en',
        country: data.country,
        ageRating: data.ageRating,
        releaseDate: new Date(data.releaseDate),
        releaseYear: data.releaseYear,
        seriesStatus: (data.seriesStatus as any) ?? 'ONGOING',
        isFeatured: data.isFeatured ?? false,
        isTrending: data.isTrending ?? false,
        isRecommended: data.isRecommended ?? false,
        status: 'DRAFT',
        genre: { connect: (data.genreIds ?? []).map((id) => ({ id })) },
      },
      include: { genre: { select: { id: true, name: true } } },
    });
  }

  async updateSeries(id: string, data: {
    title?: string; originalTitle?: string; description?: string;
    posterUrl?: string; bannerUrl?: string; trailerUrl?: string;
    director?: string; cast?: string[]; language?: string;
    country?: string; ageRating?: string; releaseDate?: string;
    releaseYear?: number; genreIds?: string[]; status?: string;
    seriesStatus?: string; isFeatured?: boolean;
    isTrending?: boolean; isRecommended?: boolean;
  }) {
    const existing = await this.prisma.series.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Series not found');

    return this.prisma.series.update({
      where: { id },
      data: {
        title: data.title,
        originalTitle: data.originalTitle,
        description: data.description,
        posterUrl: data.posterUrl,
        bannerUrl: data.bannerUrl,
        trailerUrl: data.trailerUrl,
        director: data.director,
        cast: data.cast,
        language: data.language,
        country: data.country,
        ageRating: data.ageRating,
        releaseDate: data.releaseDate ? new Date(data.releaseDate) : undefined,
        releaseYear: data.releaseYear,
        status: data.status as any,
        seriesStatus: data.seriesStatus as any,
        isFeatured: data.isFeatured,
        isTrending: data.isTrending,
        isRecommended: data.isRecommended,
        genre: data.genreIds ? {
          set: [],
          connect: data.genreIds.map((gid) => ({ id: gid })),
        } : undefined,
      },
      include: { genre: { select: { id: true, name: true } } },
    });
  }

  async deleteSeries(id: string) {
    const existing = await this.prisma.series.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Series not found');
    return this.prisma.series.delete({ where: { id } });
  }

  async publishSeries(id: string) {
    const existing = await this.prisma.series.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Series not found');
    return this.prisma.series.update({
      where: { id },
      data: { status: 'PUBLISHED' },
    });
  }

  async unpublishSeries(id: string) {
    const existing = await this.prisma.series.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Series not found');
    return this.prisma.series.update({
      where: { id },
      data: { status: 'DRAFT' },
    });
  }

  // ── SEASONS ─────────────────────────────────────────────────────────────

  async getSeasons(seriesId: string) {
    const series = await this.prisma.series.findUnique({ where: { id: seriesId } });
    if (!series) throw new NotFoundException('Series not found');

    return this.prisma.season.findMany({
      where: { seriesId },
      orderBy: { seasonNumber: 'asc' },
      include: {
        _count: { select: { episodes: true } },
        episodes: {
          orderBy: { episodeNumber: 'asc' },
          select: {
            id: true, title: true, episodeNumber: true,
            duration: true, thumbnailUrl: true, status: true,
          },
        },
      },
    });
  }

  async createSeason(seriesId: string, data: {
    seasonNumber: number; title: string;
    description?: string; releaseDate?: string; posterUrl?: string;
  }) {
    const series = await this.prisma.series.findUnique({ where: { id: seriesId } });
    if (!series) throw new NotFoundException('Series not found');

    const existing = await this.prisma.season.findUnique({
      where: { seriesId_seasonNumber: { seriesId, seasonNumber: data.seasonNumber } },
    });
    if (existing) throw new BadRequestException(`Season ${data.seasonNumber} already exists`);

    return this.prisma.season.create({
      data: {
        seriesId,
        seasonNumber: data.seasonNumber,
        title: data.title,
        description: data.description,
        releaseDate: data.releaseDate ? new Date(data.releaseDate) : undefined,
        posterUrl: data.posterUrl,
      },
    });
  }

  async updateSeason(seasonId: string, data: {
    title?: string; description?: string;
    releaseDate?: string; posterUrl?: string; status?: string;
  }) {
    const season = await this.prisma.season.findUnique({ where: { id: seasonId } });
    if (!season) throw new NotFoundException('Season not found');

    return this.prisma.season.update({
      where: { id: seasonId },
      data: {
        title: data.title,
        description: data.description,
        releaseDate: data.releaseDate ? new Date(data.releaseDate) : undefined,
        posterUrl: data.posterUrl,
        status: data.status as any,
      },
    });
  }

  async deleteSeason(seasonId: string) {
    const season = await this.prisma.season.findUnique({ where: { id: seasonId } });
    if (!season) throw new NotFoundException('Season not found');
    return this.prisma.season.delete({ where: { id: seasonId } });
  }

  // ── EPISODES ─────────────────────────────────────────────────────────────

  async getEpisodesBySeason(seriesId: string, seasonNumber: number) {
    return this.prisma.episode.findMany({
      where: { seriesId, seasonNumber },
      orderBy: { episodeNumber: 'asc' },
    });
  }

  async getEpisodeById(episodeId: string) {
    const ep = await this.prisma.episode.findUnique({ where: { id: episodeId } });
    if (!ep) throw new NotFoundException('Episode not found');
    return ep;
  }

  async createEpisode(seriesId: string, data: {
    seasonNumber: number; episodeNumber: number;
    title: string; description: string; duration: number;
    releaseDate: string; thumbnailUrl?: string;
    hlsUrl?: string; bunnyStreamUrl?: string; seasonId?: string;
  }) {
    const series = await this.prisma.series.findUnique({ where: { id: seriesId } });
    if (!series) throw new NotFoundException('Series not found');

    const existing = await this.prisma.episode.findUnique({
      where: { seriesId_seasonNumber_episodeNumber: {
        seriesId, seasonNumber: data.seasonNumber, episodeNumber: data.episodeNumber,
      }},
    });
    if (existing) {
      throw new BadRequestException(
        `Episode S${data.seasonNumber}E${data.episodeNumber} already exists`,
      );
    }

    return this.prisma.episode.create({
      data: {
        seriesId,
        seasonId: data.seasonId,
        seasonNumber: data.seasonNumber,
        episodeNumber: data.episodeNumber,
        title: data.title,
        description: data.description,
        duration: data.duration,
        releaseDate: new Date(data.releaseDate),
        thumbnailUrl: data.thumbnailUrl,
        hlsUrl: data.hlsUrl,
        bunnyStreamUrl: data.bunnyStreamUrl,
        status: 'PUBLISHED',
      },
    });
  }

  async updateEpisode(episodeId: string, data: {
    title?: string; description?: string; duration?: number;
    releaseDate?: string; thumbnailUrl?: string;
    hlsUrl?: string; bunnyStreamUrl?: string; status?: string;
  }) {
    const ep = await this.prisma.episode.findUnique({ where: { id: episodeId } });
    if (!ep) throw new NotFoundException('Episode not found');

    return this.prisma.episode.update({
      where: { id: episodeId },
      data: {
        title: data.title,
        description: data.description,
        duration: data.duration,
        releaseDate: data.releaseDate ? new Date(data.releaseDate) : undefined,
        thumbnailUrl: data.thumbnailUrl,
        hlsUrl: data.hlsUrl,
        bunnyStreamUrl: data.bunnyStreamUrl,
        status: data.status as any,
      },
    });
  }

  async deleteEpisode(episodeId: string) {
    const ep = await this.prisma.episode.findUnique({ where: { id: episodeId } });
    if (!ep) throw new NotFoundException('Episode not found');
    return this.prisma.episode.delete({ where: { id: episodeId } });
  }
}
