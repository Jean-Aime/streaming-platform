import {
  Controller,
  Get,
  Param,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SeriesService } from './series.service';

@ApiTags('Series')
@Controller('api/series')
export class SeriesController {
  constructor(private seriesService: SeriesService) {}

  @Get('trending')
  @ApiOperation({ summary: 'Get trending series' })
  async getTrending(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.seriesService.getTrending(limit);
  }

  @Get()
  @ApiOperation({ summary: 'Get all series' })
  async findAll(
    @Query('skip', new DefaultValuePipe(0), ParseIntPipe) skip: number,
    @Query('take', new DefaultValuePipe(20), ParseIntPipe) take: number,
  ) {
    return this.seriesService.findAll(skip, take);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get series by ID' })
  async findById(@Param('id') id: string) {
    return this.seriesService.findById(id);
  }
}
