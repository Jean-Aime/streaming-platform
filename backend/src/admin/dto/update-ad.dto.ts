import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

const AD_PLACEMENTS = [
  'PRE_ROLL',
  'MID_ROLL',
  'POST_ROLL',
  'BANNER',
  'SIDEBAR',
] as const;

const AD_STATUSES = ['ACTIVE', 'PAUSED', 'ARCHIVED'] as const;

export class AdminUpdateAdDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  videoUrl?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  targetUrl?: string;

  @ApiProperty({ required: false, enum: AD_PLACEMENTS })
  @IsOptional()
  @IsEnum(AD_PLACEMENTS)
  placement?: (typeof AD_PLACEMENTS)[number];

  @ApiProperty({ required: false, enum: AD_STATUSES })
  @IsOptional()
  @IsEnum(AD_STATUSES)
  status?: (typeof AD_STATUSES)[number];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  startDate?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  endDate?: string;
}
