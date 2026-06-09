import { IsString, IsEnum } from 'class-validator';

export class CreateSubscriptionDto {
  @IsEnum(['free', 'basic', 'premium', 'ultimate'])
  plan!: string;

  @IsString()
  paymentMethodId?: string;
}
