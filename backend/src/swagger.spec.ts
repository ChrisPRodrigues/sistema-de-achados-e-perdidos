
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import {
    DocumentBuilder,
    SwaggerModule,
    type OpenAPIObject,
} from '@nestjs/swagger';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { UsuariosController } from './usuarios/usuarios.controller.js';
import { UsuariosService } from './usuarios/usuarios.service.js';

import { LocaisController } from './locais/locais.controller.js';
import { LocaisService } from './locais/locais.service.js';

import { CategoriasController } from './categorias/categorias.controller.js';
import { CategoriasService } from './categorias/categorias.service.js';

import { JwtAuthGuard } from './auth/guards/jwt-auth.guard.js';
import { RolesGuard } from './auth/guards/roles.guard.js';

import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';

import { ObjetosController } from './objetos/objetos.controller.js';
import { ListarObjetosService } from './objetos/listar-objetos.service.js';

import { CadastroController } from './objetos/cadastro/cadastro.controller.js';
import { CadastroService } from './objetos/cadastro/cadastro.service.js';

import { GerenciamentoController } from './objetos/gerenciamento/gerenciamento.controller.js';
import { GerenciamentoService } from './objetos/gerenciamento/gerenciamento.service.js';

import { SolicitacaoController } from './solicitacoes/solicitacao.controller.js';
import { SolicitacaoService } from './solicitacoes/solicitacao.service.js';

import { ComprovanteController } from './comprovantes/comprovante.controller.js';
import { ComprovanteService } from './comprovantes/comprovante.service.js';

import { HistoricoController } from './historicos/historico.controller.js';
import { HistoricoService } from './historicos/historico.service.js';

import { DevolucaoController } from './devolucoes/devolucao.controller.js';
import { DevolucaoService } from './devolucoes/devolucao.service.js';

describe('Documentação Swagger/OpenAPI', () => {
    let app: INestApplication;
    let documento: OpenAPIObject;

    beforeAll(async () => {
        const moduleRef = await Test.createTestingModule({
            controllers: [
                AppController,
                UsuariosController,
                LocaisController,
                CategoriasController,
                AuthController,
                ObjetosController,
                CadastroController,
                GerenciamentoController,
                SolicitacaoController,
                ComprovanteController,
                HistoricoController,
                DevolucaoController,
            ],
            providers: [
                AppService,
                {
                    provide: DataSource,
                    useValue: {
                        query: async () => [{ '?column?': 1 }],
                    },
                },
                { provide: UsuariosService, useValue: {} },
                { provide: LocaisService, useValue: {} },
                { provide: CategoriasService, useValue: {} },
                { provide: AuthService, useValue: {} },
                { provide: ListarObjetosService, useValue: {} },
                { provide: CadastroService, useValue: {} },
                { provide: GerenciamentoService, useValue: {} },
                { provide: SolicitacaoService, useValue: {} },
                { provide: ComprovanteService, useValue: {} },
                { provide: HistoricoService, useValue: {} },
                { provide: DevolucaoService, useValue: {} },
            ],
        })
            .overrideGuard(JwtAuthGuard)
            .useValue({ canActivate: () => true })
            .overrideGuard(RolesGuard)
            .useValue({ canActivate: () => true })
            .compile();

        app = moduleRef.createNestApplication();

        await app.init();

        const config = new DocumentBuilder()
            .setTitle('API de Achados e Perdidos')
            .setDescription('Documentação da API')
            .setVersion('1.0')
            .addBearerAuth()
            .build();

        documento = SwaggerModule.createDocument(app, config);
    });

    afterAll(async () => {
        await app?.close();
    });

    it('deve gerar um documento OpenAPI válido estruturalmente', () => {
        expect(documento.openapi).toBeDefined();
        expect(documento.info.title).toBe(
            'API de Achados e Perdidos',
        );
        expect(documento.paths).toBeDefined();
    });

    it('deve documentar o esquema de autenticação JWT', () => {
        expect(
            documento.components?.securitySchemes?.bearer,
        ).toMatchObject({
            type: 'http',
            scheme: 'bearer',
        });
    });

    it('deve documentar a rota inicial', () => {
        expect(documento.paths['/']?.get).toBeDefined();
    });

    it('deve documentar a rota de verificação de disponibilidade', () => {
        expect(documento.paths['/health']?.get).toBeDefined();
        expect(
            documento.paths['/health']?.get?.responses?.['200'],
        ).toBeDefined();
        expect(
            documento.paths['/health']?.get?.responses?.['503'],
        ).toBeDefined();
    });

    it('deve documentar as rotas de usuários', () => {
        expect(documento.paths['/usuarios']?.get).toBeDefined();
        expect(documento.paths['/usuarios/{id}']?.get).toBeDefined();
        expect(documento.paths['/usuarios/{id}']?.patch).toBeDefined();
        expect(documento.paths['/usuarios/{id}']?.delete).toBeDefined();
    });

    it('deve documentar as rotas de categorias', () => {
        expect(documento.paths['/categorias']?.get).toBeDefined();
        expect(documento.paths['/categorias']?.post).toBeDefined();
        expect(documento.paths['/categorias/{id}']?.get).toBeDefined();
        expect(documento.paths['/categorias/{id}']?.patch).toBeDefined();
        expect(documento.paths['/categorias/{id}']?.delete).toBeDefined();
    });

    it('deve documentar as rotas de locais', () => {
        expect(documento.paths['/locais']?.get).toBeDefined();
        expect(documento.paths['/locais']?.post).toBeDefined();
        expect(documento.paths['/locais/{id}']?.get).toBeDefined();
        expect(documento.paths['/locais/{id}']?.patch).toBeDefined();
        expect(documento.paths['/locais/{id}']?.delete).toBeDefined();
    });

    it('deve gerar os esquemas dos DTOs', () => {
        const schemas = documento.components?.schemas;

        expect(schemas?.CriarCategoriaDto).toBeDefined();
        expect(schemas?.CriarLocalDto).toBeDefined();
        expect(schemas?.AtualizarUsuarioDto).toBeDefined();
        expect(schemas?.UsuarioRespostaDto).toBeDefined();
    });

    it('deve documentar a autenticação nas rotas protegidas', () => {
        expect(
            documento.paths['/usuarios']?.get?.security,
        ).toContainEqual({ bearer: [] });

        expect(
            documento.paths['/categorias']?.post?.security,
        ).toContainEqual({ bearer: [] });
    });

    it('deve documentar a resposta 403 nas rotas restritas', () => {
        expect(
            documento.paths['/usuarios']?.get?.responses?.['403'],
        ).toBeDefined();

        expect(
            documento.paths['/usuarios/{id}']?.patch?.responses?.['403'],
        ).toBeDefined();
    });

    it('deve documentar as rotas de autenticação', () => {
        expect(documento.paths['/auth/login']?.post).toBeDefined();
        expect(documento.paths['/auth/cadastro']?.post).toBeDefined();
        expect(documento.paths['/auth/me']?.get).toBeDefined();
        expect(documento.paths['/auth/area-docente']?.get).toBeDefined();
    });

    it('deve documentar todas as rotas de objetos', () => {
        expect(documento.paths['/objetos']?.get).toBeDefined();
        expect(documento.paths['/objetos']?.post).toBeDefined();
        expect(documento.paths['/objetos/{id}']?.get).toBeDefined();
        expect(documento.paths['/objetos/{id}']?.patch).toBeDefined();
        expect(documento.paths['/objetos/{id}']?.delete).toBeDefined();

        expect(
            documento.paths['/objetos/{id}/devolucao']?.patch,
        ).toBeDefined();
    });

    for (const recurso of [
        'solicitacoes',
        'comprovantes',
        'historicos',
        'devolucoes',
    ]) {
        it(`deve documentar todas as rotas de ${recurso}`, () => {
            expect(documento.paths[`/${recurso}`]?.get).toBeDefined();
            expect(documento.paths[`/${recurso}`]?.post).toBeDefined();

            expect(
                documento.paths[`/${recurso}/{id}`]?.get,
            ).toBeDefined();

            expect(
                documento.paths[`/${recurso}/{id}`]?.patch,
            ).toBeDefined();

            expect(
                documento.paths[`/${recurso}/{id}`]?.delete,
            ).toBeDefined();
        });
    }

    it('deve documentar os DTOs dos demais módulos', () => {
        const schemas = documento.components?.schemas;
        const dtosEsperados = [
            'LoginDto',
            'CadastroDto',
            'CriarObjetoDto',
            'AtualizarObjetoDto',
            'ObjetoRespostaDto',
            'ObjetosPaginadosRespostaDto',
            'CriarSolicitacaoDto',
            'AtualizarSolicitacaoDto',
            'SolicitacaoRespostaDto',
            'CriarComprovanteDto',
            'AtualizarComprovanteDto',
            'ComprovanteRespostaDto',
            'CriarHistoricoDto',
            'AtualizarHistoricoDto',
            'HistoricoRespostaDto',
            'CriarDevolucaoDto',
            'AtualizarDevolucaoDto',
            'DevolucaoRespostaDto',
            'RegistrarDevolucaoDto',
        ];

        for (const dto of dtosEsperados) {
            expect(schemas?.[dto], `DTO ausente: ${dto}`).toBeDefined();
        }
    });

    it('deve permitir serializar o documento OpenAPI em JSON', () => {
        const json = JSON.stringify(documento);
        const contrato = JSON.parse(json);

        expect(contrato.openapi).toBeDefined();
        expect(contrato.paths).toBeDefined();
        expect(contrato.components).toBeDefined();
    });
});
