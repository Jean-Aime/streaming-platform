import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SeriesService } from './series.service';

@ApiTags('Series')
@Controller('api/series')
export class SeriesController {
  constructor(private seriesService: SeriesService) {}

  @Get('trending')
  @ApiOperation({ summary: 'Get trending series' })
  async getTrending(@Query('limit') limit?: string) {
    return this.seriesService.getTrending(Number(limit) || 10);
  }

  @Get()
  @ApiOperation({ summary: 'Get all series' })
  async findAll(@Query('skip') skip?: string, @Query('take') take?: string) {
    return this.seriesService.findAll(Number(skip) || 0, Number(take) || 20);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get series by ID' })
  async findById(@Param('id') id: string) {
    return this.seriesService.findById(id);
  }
}
