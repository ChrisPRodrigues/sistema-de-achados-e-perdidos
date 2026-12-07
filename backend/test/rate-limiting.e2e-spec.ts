
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Controller, Get, INestApplication } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import {
  ThrottlerGuard,
  ThrottlerModule,
} from '@nestjs/throttler';
import request from 'supertest';

@Controller('rate-test')
class RateTestController {
  @Get()
  testar() {
    return { ok: true };
  }
}

describe('Rate limiting (E2E)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        ThrottlerModule.forRoot([
          {
            name: 'default',
            ttl: 60_000,
            limit: 2,
          },
        ]),
      ],
      controllers: [RateTestController],
      providers: [
        {
          provide: APP_GUARD,
          useClass: ThrottlerGuard,
        },
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('deve bloquear requisições acima do limite permitido', async () => {
    const server = app.getHttpServer();

    await request(server).get('/rate-test').expect(200);
    await request(server).get('/rate-test').expect(200);
    await request(server).get('/rate-test').expect(429);
  });
});
