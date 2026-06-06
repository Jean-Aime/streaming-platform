import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { CreatePaymentMethodDto } from './dto/create-payment-method.dto';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async getSubscription(userId: string) {
    const subscription = await this.prisma.subscription.findUnique({
      where: { userId },
    });

    if (!subscription) {
      return { plan: 'free', status: 'active' };
    }

    return subscription;
  }

  async createSubscription(userId: string, createSubscriptionDto: CreateSubscriptionDto) {
    const { plan, paymentMethodId } = createSubscriptionDto;

    const validPlans = ['free', 'basic', 'premium', 'ultimate'];
    if (!validPlans.includes(plan)) {
      throw new BadRequestException('Invalid subscription plan');
    }

    const paymentMethod = await this.prisma.paymentMethod.findFirst({
      where: { userId, id: paymentMethodId },
    });

    if (!paymentMethod && plan !== 'free') {
      throw new BadRequestException('Payment method not found');
    }

    const planPrices: Record<string, number> = {
      free: 0,
      basic: 4.99,
      premium: 9.99,
      ultimate: 14.99,
    };

    const price = planPrices[plan];
    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000);

    const subscription = await this.prisma.subscription.upsert({
      where: { userId },
      update: {
        plan,
        status: 'active',
        startDate,
        endDate,
        autoRenew: true,
        price,
      },
      create: {
        userId,
        plan,
        status: 'active',
        startDate,
        endDate,
        autoRenew: true,
        price,
      },
    });

    if (plan !== 'free' && paymentMethodId) {
      await this.prisma.invoice.create({
        data: {
          userId,
          amount: price,
          status: 'paid',
          description: `${plan.toUpperCase()} subscription`,
          paymentMethodId,
        },
      });
    }

    return subscription;
  }

  async cancelSubscription(userId: string) {
    const subscription = await this.prisma.subscription.findUnique({
      where: { userId },
    });

    if (!subscription) {
      throw new NotFoundException('Subscription not found');
    }

    return this.prisma.subscription.update({
      where: { userId },
      data: {
        status: 'cancelled',
        autoRenew: false,
      },
    });
  }

  async getPaymentMethods(userId: string) {
    return this.prisma.paymentMethod.findMany({
      where: { userId },
      select: {
        id: true,
        type: true,
        last4: true,
        expiryMonth: true,
        expiryYear: true,
        isDefault: true,
        createdAt: true,
      },
    });
  }

  async addPaymentMethod(userId: string, createPaymentMethodDto: CreatePaymentMethodDto) {
    const { type, cardNumber, expiryMonth, expiryYear, cvv, holderName } = createPaymentMethodDto;

    if (type === 'card' && (!cardNumber || !expiryMonth || !expiryYear || !cvv)) {
      throw new BadRequestException('Card details are required');
    }

    const last4 = cardNumber?.slice(-4);

    const existingDefault = await this.prisma.paymentMethod.findFirst({
      where: { userId, isDefault: true },
    });

    const isDefault = !existingDefault;

    const paymentMethod = await this.prisma.paymentMethod.create({
      data: {
        userId,
        type,
        last4,
        expiryMonth,
        expiryYear,
        isDefault,
        holderName,
      },
    });

    return {
      id: paymentMethod.id,
      type: paymentMethod.type,
      last4: paymentMethod.last4,
      expiryMonth: paymentMethod.expiryMonth,
      expiryYear: paymentMethod.expiryYear,
      isDefault: paymentMethod.isDefault,
    };
  }

  async deletePaymentMethod(userId: string, methodId: string) {
    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id: methodId },
    });

    if (!paymentMethod) {
      throw new NotFoundException('Payment method not found');
    }

    if (paymentMethod.userId !== userId) {
      throw new ForbiddenException('You can only delete your own payment methods');
    }

    await this.prisma.paymentMethod.delete({
      where: { id: methodId },
    });

    if (paymentMethod.isDefault) {
      const nextDefault = await this.prisma.paymentMethod.findFirst({
        where: { userId },
      });

      if (nextDefault) {
        await this.prisma.paymentMethod.update({
          where: { id: nextDefault.id },
          data: { isDefault: true },
        });
      }
    }

    return { message: 'Payment method deleted successfully' };
  }

  async setDefaultPaymentMethod(userId: string, methodId: string) {
    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id: methodId },
    });

    if (!paymentMethod) {
      throw new NotFoundException('Payment method not found');
    }

    if (paymentMethod.userId !== userId) {
      throw new ForbiddenException('You can only update your own payment methods');
    }

    await this.prisma.paymentMethod.updateMany({
      where: { userId },
      data: { isDefault: false },
    });

    return this.prisma.paymentMethod.update({
      where: { id: methodId },
      data: { isDefault: true },
    });
  }

  async getInvoices(userId: string) {
    return this.prisma.invoice.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        paymentMethod: {
          select: {
            type: true,
            last4: true,
          },
        },
      },
    });
  }
}
