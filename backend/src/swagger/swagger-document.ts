import { Test } from '@nestjs/testing';
import { SwaggerModule, type OpenAPIObject } from '@nestjs/swagger';
import { DataSource } from 'typeorm';

import { criarConfiguracaoSwagger } from './swagger.config.js';

import { AppController } from '../app.controller.js';
import { AppService } from '../app.service.js';

import { UsuariosController } from '../usuarios/usuarios.controller.js';
import { UsuariosService } from '../usuarios/usuarios.service.js';

import { LocaisController } from '../locais/locais.controller.js';
import { LocaisService } from '../locais/locais.service.js';

import { CategoriasController } from '../categorias/categorias.controller.js';
import { CategoriasService } from '../categorias/categorias.service.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';

import { AuthController } from '../auth/auth.controller.js';
import { AuthService } from '../auth/auth.service.js';

import { ObjetosController } from '../objetos/objetos.controller.js';
import { ListarObjetosService } from '../objetos/listar-objetos.service.js';

import { CadastroController } from '../objetos/cadastro/cadastro.controller.js';
import { CadastroService } from '../objetos/cadastro/cadastro.service.js';

import { GerenciamentoController } from '../objetos/gerenciamento/gerenciamento.controller.js';
import { GerenciamentoService } from '../objetos/gerenciamento/gerenciamento.service.js';

import { SolicitacaoController } from '../solicitacoes/solicitacao.controller.js';
import { SolicitacaoService } from '../solicitacoes/solicitacao.service.js';

import { ComprovanteController } from '../comprovantes/comprovante.controller.js';
import { ComprovanteService } from '../comprovantes/comprovante.service.js';

import { HistoricoController } from '../historicos/historico.controller.js';
import { HistoricoService } from '../historicos/historico.service.js';

import { DevolucaoController } from '../devolucoes/devolucao.controller.js';
import { DevolucaoService } from '../devolucoes/devolucao.service.js';

export async function gerarDocumentoOpenAPI(): Promise<OpenAPIObject> {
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

    const app = moduleRef.createNestApplication();

    try {
        await app.init();

        return SwaggerModule.createDocument(
            app,
            criarConfiguracaoSwagger(),
        );
    } finally {
        await app.close();
    }
}