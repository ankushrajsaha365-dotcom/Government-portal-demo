import { Test, TestingModule } from '@nestjs/testing';
import { HealthCheckResponseSchema } from '@gov-portal/shared';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = moduleRef.get<AppController>(AppController);
  });

  it('returns valid health metadata including all scaffolded modules', () => {
    const result = appController.getHealth();
    const parsed = HealthCheckResponseSchema.parse(result);

    expect(parsed.status).toBe('ok');
    expect(parsed.service).toBe('gov-portal-api');
    expect(parsed.modules).toEqual([
      'auth',
      'users',
      'schemes',
      'grievances',
      'notifications',
      'admin',
    ]);
  });
});
