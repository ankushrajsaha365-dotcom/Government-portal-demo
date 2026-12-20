import { Injectable } from '@nestjs/common';
import { HealthCheckResponse } from '@gov-portal/shared';

@Injectable()
export class AppService {
  getHealth(): HealthCheckResponse {
    return {
      status: 'ok',
      service: 'gov-portal-api',
      timestamp: new Date().toISOString(),
      modules: ['auth', 'users', 'schemes', 'grievances', 'notifications', 'admin'],
    };
  }
}
