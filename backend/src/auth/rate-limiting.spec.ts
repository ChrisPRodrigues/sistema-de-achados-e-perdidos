
import { describe, expect, it } from 'vitest';
import { MODULE_METADATA } from '@nestjs/common/constants';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard,ThrottlerModule,} from '@nestjs/throttler';
import { AppModule } from '../app.module.js';
import { AuthController } from './auth.controller.js';

describe('Configuracao de rate limiting', () => {
  it('deve registrar o ThrottlerGuard como protecao global', () => {
    const providers = Reflect.getMetadata(
      MODULE_METADATA.PROVIDERS,
      AppModule,
    );

    expect(providers).toContainEqual({
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    });
  });

  it('deve importar o modulo de rate limiting', () => {
    const imports = Reflect.getMetadata(
      MODULE_METADATA.IMPORTS,
      AppModule,
    );

    expect(imports).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          module: ThrottlerModule,
        }),
      ]),
    );
  });

  it('deve limitar o login a 5 requisicoes por minuto', () => {
    const login = AuthController.prototype.login;

    expect(
      Reflect.getMetadata('THROTTLER:LIMITdefault', login),
    ).toBe(5);

    expect(
      Reflect.getMetadata('THROTTLER:TTLdefault', login),
    ).toBe(60_000);
  });
});
