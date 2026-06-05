import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SeriesService } from './series.service';

@ApiTags('Series')
@Controller('api/series')
export class SeriesController {
  constructor(private seriesService: SeriesService) {}

  @Get('trending')
  @ApiOperation({ summary: 'Get trending series' })
  async getTrending(@Query('limit') limit = 10) {
    return this.seriesService.getTrending(limit);
  }

  @Get()
  @ApiOperation({ summary: 'Get all series' })
  async findAll(@Query('skip') skip = 0, @Query('take') take = 20) {
    return this.seriesService.findAll(skip, take);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get series by ID' })
  async findById(@Param('id') id: string) {
    return this.seriesService.findById(id);
  }
}
