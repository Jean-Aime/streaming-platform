import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class AdsService {
  constructor(private prisma: PrismaService) {}

  async getActiveAds(placement?: string) {
    const now = new Date();
    return this.prisma.ad.findMany({
      where: {
        status: 'ACTIVE',
        startDate: { lte: now },
        endDate: { gte: now },
        placement: placement ? (placement as 'PRE_ROLL' | 'MID_ROLL' | 'POST_ROLL' | 'BANNER' | 'SIDEBAR') : undefined,
      },
    });
  }

  async recordImpression(adId: string) {
    return this.prisma.ad.update({
      where: { id: adId },
      data: { impressions: { increment: 1 } },
    });
  }

  async recordClick(adId: string) {
    return this.prisma.ad.update({
      where: { id: adId },
      data: { clicks: { increment: 1 } },
    });
  }

  async getAdStats(adId: string) {
    return this.prisma.ad.findUnique({
      where: { id: adId },
      select: {
        id: true,
        title: true,
        impressions: true,
        clicks: true,
        placement: true,
        status: true,
      },
    });
  }
}
