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

  @Get('health/ready')
  @ApiOperation({ summary: 'Readiness probe' })
  async checkReadiness() {
    return this.healthService.checkReadiness();
  }

  @Get('health/live')
  @ApiOperation({ summary: 'Liveness probe' })
  async checkLiveness() {
    return {
      status: 'alive',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('admin/health')
  @ApiOperation({ summary: 'Check database health' })
  async checkDatabaseHealth() {
    return this.healthService.checkDatabaseHealth();
  }
}
