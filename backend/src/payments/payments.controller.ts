import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { CreatePaymentMethodDto } from './dto/create-payment-method.dto';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';

@ApiTags('Payments')
@Controller('api/payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Get('subscription')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get user subscription' })
  async getSubscription(@Request() req: any) {
    return this.paymentsService.getSubscription(req.user.sub);
  }

  @Post('subscribe')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create or upgrade subscription' })
  async subscribe(@Request() req: any, @Body() createSubscriptionDto: CreateSubscriptionDto) {
    return this.paymentsService.createSubscription(req.user.sub, createSubscriptionDto);
  }

  @Post('cancel')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Cancel subscription' })
  async cancelSubscription(@Request() req: any) {
    return this.paymentsService.cancelSubscription(req.user.sub);
  }

  @Get('methods')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get payment methods' })
  async getPaymentMethods(@Request() req: any) {
    return this.paymentsService.getPaymentMethods(req.user.sub);
  }

  @Post('methods')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Add payment method' })
  async addPaymentMethod(@Request() req: any, @Body() createPaymentMethodDto: CreatePaymentMethodDto) {
    return this.paymentsService.addPaymentMethod(req.user.sub, createPaymentMethodDto);
  }

  @Delete('methods/:methodId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete payment method' })
  async deletePaymentMethod(@Request() req: any, @Param('methodId') methodId: string) {
    return this.paymentsService.deletePaymentMethod(req.user.sub, methodId);
  }

  @Post('methods/:methodId/default')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Set default payment method' })
  async setDefaultPaymentMethod(@Request() req: any, @Param('methodId') methodId: string) {
    return this.paymentsService.setDefaultPaymentMethod(req.user.sub, methodId);
  }

  @Get('invoices')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Get user invoices' })
  async getInvoices(@Request() req: any) {
    return this.paymentsService.getInvoices(req.user.sub);
  }
}
