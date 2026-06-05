import { IsString, IsNumber, IsDateString, IsOptional, IsArray, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMovieDto {
  @ApiProperty()
  @IsString()
  title!: string;

  @ApiProperty()
  @IsString()
  description!: string;

  @ApiProperty()
  @IsString()
  posterUrl!: string;

  @ApiProperty()
  @IsString()
  bannerUrl!: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  trailerUrl?: string;

  @ApiProperty()
  @IsNumber()
  @Min(1)
  duration!: number;

  @ApiProperty()
  @IsDateString()
  releaseDate!: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  rating?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  language?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsArray()
  subtitles?: string[];

  @ApiProperty({ required: false })
  @IsOptional()
  @IsArray()
  cast?: string[];

  @ApiProperty()
  @IsString()
  director!: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsArray()
  genreIds?: string[];
}
