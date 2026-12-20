import { Controller, Get } from '@nestjs/common';
import { HealthCheckResponse } from '@gov-portal/shared';
import { AppService } from './app.service';

@Controller('health')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHealth(): HealthCheckResponse {
    return this.appService.getHealth();
  }
}
