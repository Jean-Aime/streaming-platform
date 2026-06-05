import { Controller, Get, Post, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AdsService } from './ads.service';

@ApiTags('Ads')
@Controller('api/ads')
export class AdsController {
  constructor(private adsService: AdsService) {}

  @Get('active')
  @ApiOperation({ summary: 'Get active ads' })
  async getActiveAds(@Query('placement') placement?: string) {
    return this.adsService.getActiveAds(placement);
  }

  @Post(':id/impression')
  @ApiOperation({ summary: 'Record ad impression' })
  async recordImpression(@Param('id') id: string) {
    return this.adsService.recordImpression(id);
  }

  @Post(':id/click')
  @ApiOperation({ summary: 'Record ad click' })
  async recordClick(@Param('id') id: string) {
    return this.adsService.recordClick(id);
  }

  @Get(':id/stats')
  @ApiOperation({ summary: 'Get ad statistics' })
  async getAdStats(@Param('id') id: string) {
    return this.adsService.getAdStats(id);
  }
}
