import { beforeAll, describe, expect, it } from 'vitest';
import type { OpenAPIObject } from '@nestjs/swagger';

import { gerarDocumentoOpenAPI } from './swagger/swagger-document.js';

describe('Documentação Swagger/OpenAPI', () => {
    let documento: OpenAPIObject;

    beforeAll(async () => {
        documento = await gerarDocumentoOpenAPI();
    });

    it('deve gerar um documento OpenAPI válido estruturalmente', () => {
        expect(documento.openapi).toBeDefined();
        expect(documento.info.title).toBe('Sistema de Achados e Perdidos');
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
        expect(documento.paths['/health']?.get?.responses?.['200']).toBeDefined();
        expect(documento.paths['/health']?.get?.responses?.['503']).toBeDefined();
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
        expect(documento.paths['/usuarios']?.get?.security).toContainEqual({ bearer: [] });
        expect(documento.paths['/categorias']?.post?.security).toContainEqual({ bearer: [] });
    });

    it('deve documentar a resposta 403 nas rotas restritas', () => {
        expect(documento.paths['/usuarios']?.get?.responses?.['403']).toBeDefined();
        expect(documento.paths['/usuarios/{id}']?.patch?.responses?.['403']).toBeDefined();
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
        expect(documento.paths['/objetos/{id}/devolucao']?.patch).toBeDefined();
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
            expect(documento.paths[`/${recurso}/{id}`]?.get).toBeDefined();
            expect(documento.paths[`/${recurso}/{id}`]?.patch).toBeDefined();
            expect(documento.paths[`/${recurso}/{id}`]?.delete).toBeDefined();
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