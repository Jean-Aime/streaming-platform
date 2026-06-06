import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class SocialService {
  constructor(private prisma: PrismaService) {}

  async followUser(userId: string, targetUserId: string) {
    if (userId === targetUserId) {
      throw new BadRequestException('You cannot follow yourself');
    }

    const targetUser = await this.prisma.user.findUnique({
      where: { id: targetUserId },
    });

    if (!targetUser) {
      throw new NotFoundException('User not found');
    }

    const existingFollow = await this.prisma.follow.findFirst({
      where: { followerId: userId, followingId: targetUserId },
    });

    if (existingFollow) {
      throw new BadRequestException('Already following this user');
    }

    return this.prisma.follow.create({
      data: {
        followerId: userId,
        followingId: targetUserId,
      },
    });
  }

  async unfollowUser(userId: string, targetUserId: string) {
    const follow = await this.prisma.follow.findFirst({
      where: { followerId: userId, followingId: targetUserId },
    });

    if (!follow) {
      throw new NotFoundException('Not following this user');
    }

    return this.prisma.follow.delete({
      where: { id: follow.id },
    });
  }

  async getFollowers(userId: string) {
    return this.prisma.follow.findMany({
      where: { followingId: userId },
      include: {
        follower: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async getFollowing(userId: string) {
    return this.prisma.follow.findMany({
      where: { followerId: userId },
      include: {
        following: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async shareMovie(userId: string, movieId: string, platform: string, message?: string) {
    return this.prisma.share.create({
      data: {
        userId,
        movieId,
        platform,
        message,
      },
    });
  }

  async recommendMovie(userId: string, movieId: string, toUserId: string, message?: string) {
    if (userId === toUserId) {
      throw new BadRequestException('You cannot recommend to yourself');
    }

    const targetUser = await this.prisma.user.findUnique({
      where: { id: toUserId },
    });

    if (!targetUser) {
      throw new NotFoundException('User not found');
    }

    return this.prisma.recommendation.create({
      data: {
        fromUserId: userId,
        toUserId,
        movieId,
        message,
        status: 'pending',
      },
    });
  }

  async getRecommendations(userId: string) {
    return this.prisma.recommendation.findMany({
      where: { toUserId: userId },
      include: {
        fromUser: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async acceptRecommendation(id: string, userId: string) {
    const recommendation = await this.prisma.recommendation.findUnique({
      where: { id },
    });

    if (!recommendation) {
      throw new NotFoundException('Recommendation not found');
    }

    if (recommendation.toUserId !== userId) {
      throw new ForbiddenException('You can only accept recommendations sent to you');
    }

    return this.prisma.recommendation.update({
      where: { id },
      data: { status: 'accepted' },
    });
  }

  async rejectRecommendation(id: string, userId: string) {
    const recommendation = await this.prisma.recommendation.findUnique({
      where: { id },
    });

    if (!recommendation) {
      throw new NotFoundException('Recommendation not found');
    }

    if (recommendation.toUserId !== userId) {
      throw new ForbiddenException('You can only reject recommendations sent to you');
    }

    return this.prisma.recommendation.update({
      where: { id },
      data: { status: 'rejected' },
    });
  }
}
