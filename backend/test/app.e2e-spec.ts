
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { Reflector } from '@nestjs/core';
import request from 'supertest';
import { vi } from 'vitest';

import { SolicitacaoController } from '../src/solicitacoes/solicitacao.controller.js';
import { SolicitacaoService } from '../src/solicitacoes/solicitacao.service.js';
import { GerenciamentoController } from '../src/objetos/gerenciamento/gerenciamento.controller.js';
import { GerenciamentoService } from '../src/objetos/gerenciamento/gerenciamento.service.js';

import { JwtAuthGuard } from '../src/auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../src/auth/guards/roles.guard.js';

describe('API - testes de acesso (e2e)', () => {
  let app: INestApplication;
  let jwtService: JwtService;
  let tokenAluno: string;
  let tokenDocente: string;

  const segredoTeste =
    'segredo-exclusivo-para-testes-e2e-com-mais-de-32-caracteres';

  const solicitacaoServiceMock = {
    listar: vi.fn().mockResolvedValue([]),
    cadastrar: vi.fn(),
    buscarPorId: vi.fn(),
    atualizar: vi.fn(),
    remover: vi.fn(),
  };

  const gerenciamentoServiceMock = {
    atualizar: vi.fn(),
    remover: vi.fn(),
    devolver: vi.fn(),
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        imports: [
          JwtModule.register({
            secret: segredoTeste,
            signOptions: { expiresIn: '1h' },
          }),
        ],
        controllers: [
          SolicitacaoController,
          GerenciamentoController,
        ],
        providers: [
          Reflector,
          JwtAuthGuard,
          RolesGuard,
          {
            provide: SolicitacaoService,
            useValue: solicitacaoServiceMock,
          },
          {
            provide: GerenciamentoService,
            useValue: gerenciamentoServiceMock,
          },
        ],
      }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();

    jwtService = moduleFixture.get<JwtService>(JwtService);

    tokenAluno = await jwtService.signAsync({
      sub: 'usuario-aluno',
      tipo: 'aluno',
    });

    tokenDocente = await jwtService.signAsync({
      sub: 'usuario-docente',
      tipo: 'docente',
    });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    vi.clearAllMocks();
    solicitacaoServiceMock.listar.mockResolvedValue([]);
  });

  it('deve retornar 401 ao listar solicitações sem token', async () => {
    await request(app.getHttpServer())
      .get('/solicitacoes')
      .expect(401);
  });

  it('deve retornar 401 ao listar solicitações com token inválido', async () => {
    await request(app.getHttpServer())
      .get('/solicitacoes')
      .set('Authorization', 'Bearer token-invalido')
      .expect(401);
  });

  it('deve permitir listar solicitações com token válido', async () => {
    await request(app.getHttpServer())
      .get('/solicitacoes')
      .set('Authorization', `Bearer ${tokenAluno}`)
      .expect(200)
      .expect([]);

    expect(solicitacaoServiceMock.listar).toHaveBeenCalledWith({
      sub: 'usuario-aluno',
      tipo: 'aluno',
    });
  });

  it('deve retornar 403 quando aluno tentar atualizar objeto', async () => {
    await request(app.getHttpServer())
      .patch('/objetos/550e8400-e29b-41d4-a716-446655440000')
      .set('Authorization', `Bearer ${tokenAluno}`)
      .send({})
      .expect(403);

    expect(gerenciamentoServiceMock.atualizar).not.toHaveBeenCalled();
  });

  it('deve permitir que docente alcance a rota de atualização', async () => {
    const id = '550e8400-e29b-41d4-a716-446655440000';

    gerenciamentoServiceMock.atualizar.mockRejectedValueOnce(
      new Error('Falha simulada no serviço'),
    );

    await request(app.getHttpServer())
      .patch(`/objetos/${id}`)
      .set('Authorization', `Bearer ${tokenDocente}`)
      .send({})
      .expect(500);

    expect(gerenciamentoServiceMock.atualizar).toHaveBeenCalled();
  });
});
