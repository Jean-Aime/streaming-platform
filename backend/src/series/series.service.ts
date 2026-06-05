import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class SeriesService {
  constructor(private prisma: PrismaService) {}

  async findAll(skip = 0, take = 20) {
    const [series, total] = await Promise.all([
      this.prisma.series.findMany({
        skip,
        take,
        include: { genre: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.series.count(),
    ]);
    return { series, total, skip, take };
  }

  async findById(id: string) {
    const series = await this.prisma.series.findUnique({
      where: { id },
      include: { genre: true, episodes: true },
    });

    if (!series) {
      throw new NotFoundException('Series not found');
    }

    return series;
  }

  async getTrending(limit = 10) {
    return this.prisma.series.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { views: 'desc' },
      take: limit,
      include: { genre: true },
    });
  }
}
