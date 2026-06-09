import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AdminCreateMovieDto {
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
  @IsInt()
  @Min(1)
  duration!: number;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  @IsString()
  releaseDate!: string;

  @ApiProperty()
  @IsString()
  director!: string;

  @ApiProperty({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  cast!: string[];

  @ApiProperty()
  @IsString()
  language!: string;

  @ApiProperty({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  subtitles!: string[];

  @ApiProperty({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  genreIds!: string[];

  @ApiProperty({ type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  categoryIds?: string[];
}
