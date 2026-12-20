import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('API Scaffold (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/v1/health responds with 200 and module list', async () => {
    const response = await request(app.getHttpServer()).get('/api/v1/health').expect(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.modules).toHaveLength(6);
  });

  it.each(['auth', 'users', 'schemes', 'grievances', 'notifications', 'admin'])(
    'GET /api/v1/%s/status responds with scaffolded status',
    async (moduleName) => {
      const response = await request(app.getHttpServer())
        .get(`/api/v1/${moduleName}/status`)
        .expect(200);
      expect(response.body).toEqual({
        module: moduleName,
        status: 'scaffolded',
      });
    },
  );
});
