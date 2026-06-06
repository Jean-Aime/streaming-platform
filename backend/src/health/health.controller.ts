import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { HealthService } from './health.service';

@ApiTags('Health')
@Controller('api')
export class HealthController {
  constructor(private healthService: HealthService) {}

  @Get('health')
  @ApiOperation({ summary: 'Check API health' })
  async checkHealth() {
    return this.healthService.checkHealth();
  }

  @Get('admin/health')
  @ApiOperation({ summary: 'Check database health' })
  async checkDatabaseHealth() {
    return this.healthService.checkDatabaseHealth();
  }
}
