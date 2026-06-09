import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

const PUBLIC_USER_SELECT = {
  id: true,
  username: true,
  firstName: true,
  lastName: true,
  avatar: true,
} as const;

@Injectable()
export class SocialService {
  constructor(private prisma: PrismaService) {}

  async followUser(userId: string, targetUserId: string) {
    if (userId === targetUserId) {
      throw new BadRequestException('You cannot follow yourself');
    }

    const target = await this.prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true },
    });
    if (!target) {
      throw new NotFoundException('User not found');
    }

    await this.prisma.follow.upsert({
      where: {
        followerId_followingId: {
          followerId: userId,
          followingId: targetUserId,
        },
      },
      create: { followerId: userId, followingId: targetUserId },
      update: {},
    });

    return { message: 'User followed', following: true };
  }

  async unfollowUser(userId: string, targetUserId: string) {
    await this.prisma.follow.deleteMany({
      where: { followerId: userId, followingId: targetUserId },
    });

    return { message: 'User unfollowed', following: false };
  }

  async getFollowers(userId: string) {
    const follows = await this.prisma.follow.findMany({
      where: { followingId: userId },
      include: { follower: { select: PUBLIC_USER_SELECT } },
      orderBy: { createdAt: 'desc' },
    });
    return follows.map((f) => f.follower);
  }

  async getFollowing(userId: string) {
    const follows = await this.prisma.follow.findMany({
      where: { followerId: userId },
      include: { following: { select: PUBLIC_USER_SELECT } },
      orderBy: { createdAt: 'desc' },
    });
    return follows.map((f) => f.following);
  }

  async shareMovie(
    _userId: string,
    movieId: string,
    platform: string,
    message?: string,
  ) {
    const movie = await this.prisma.movie.findUnique({
      where: { id: movieId },
      select: { id: true, title: true },
    });
    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    const appUrl = process.env.FRONTEND_URL || 'http://localhost:8080';
    const shareUrl = `${appUrl}/watch/${movie.id}`;
    const text = message || `Check out "${movie.title}"!`;

    const shareLinks: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text} ${shareUrl}`)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    };

    return {
      shareUrl,
      platform,
      link: shareLinks[platform.toLowerCase()] ?? shareUrl,
    };
  }

  async recommendMovie(
    userId: string,
    movieId: string,
    toUserId: string,
    message?: string,
  ) {
    if (userId === toUserId) {
      throw new BadRequestException('You cannot recommend to yourself');
    }

    const [targetUser, movie] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: toUserId } }),
      this.prisma.movie.findUnique({
        where: { id: movieId },
        select: { id: true, title: true },
      }),
    ]);

    if (!targetUser) {
      throw new NotFoundException('User not found');
    }
    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    await this.prisma.notification.create({
      data: {
        userId: toUserId,
        title: 'New movie recommendation',
        message: message || `Someone recommended "${movie.title}" to you.`,
        type: 'SYSTEM',
      },
    });

    return { message: 'Recommendation sent' };
  }

  async getRecommendations(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId, title: 'New movie recommendation' },
      orderBy: { createdAt: 'desc' },
    });
  }

  async acceptRecommendation(id: string, userId: string) {
    const notification = await this.prisma.notification.findFirst({
      where: { id, userId },
    });
    if (!notification) {
      throw new NotFoundException('Recommendation not found');
    }
    await this.prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
    return { message: 'Recommendation accepted' };
  }

  async rejectRecommendation(id: string, userId: string) {
    const notification = await this.prisma.notification.findFirst({
      where: { id, userId },
    });
    if (!notification) {
      throw new NotFoundException('Recommendation not found');
    }
    await this.prisma.notification.delete({ where: { id } });
    return { message: 'Recommendation rejected' };
  }
}
