import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

const AD_PLACEMENTS = [
  'PRE_ROLL',
  'MID_ROLL',
  'POST_ROLL',
  'BANNER',
  'SIDEBAR',
] as const;

export class AdminCreateAdDto {
  @ApiProperty()
  @IsString()
  title!: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsString()
  imageUrl!: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  videoUrl?: string;

  @ApiProperty()
  @IsString()
  targetUrl!: string;

  @ApiProperty({ enum: AD_PLACEMENTS })
  @IsEnum(AD_PLACEMENTS)
  placement!: (typeof AD_PLACEMENTS)[number];

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  @IsString()
  startDate!: string;

  @ApiProperty({ example: '2024-02-01T00:00:00.000Z' })
  @IsString()
  endDate!: string;
}
