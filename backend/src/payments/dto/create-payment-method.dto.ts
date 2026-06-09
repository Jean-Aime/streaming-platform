import { IsString, IsEnum, IsOptional, IsNumber } from 'class-validator';

export class CreatePaymentMethodDto {
  @IsEnum(['card', 'paypal'])
  type!: string;

  @IsOptional()
  @IsString()
  cardNumber?: string;

  @IsOptional()
  @IsNumber()
  expiryMonth?: number;

  @IsOptional()
  @IsNumber()
  expiryYear?: number;

  @IsOptional()
  @IsString()
  cvv?: string;

  @IsOptional()
  @IsString()
  holderName?: string;
}
