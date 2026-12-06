import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

import { HistoricoRespostaDto } from './dto/historico-resposta.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import type { Historico } from './historico.interface.js';
import { HistoricoService } from './historico.service.js';
import { CriarHistoricoDto } from './dto/criar-historico.dto.js';
import { AtualizarHistoricoDto } from './dto/atualizar-historico.dto.js';

@ApiTags('Históricos')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Usuário não autenticado',
})
@ApiResponse({
  status: 403,
  description: 'Acesso restrito aos docentes',
})
@Controller('historicos')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('docente')
export class HistoricoController {
  constructor(
    private readonly historicoService: HistoricoService,
  ) {}

  @ApiOperation({
    summary: 'Listar históricos',
    description: 'Operação exclusiva para docentes.',
  })
  @ApiResponse({
    status: 200,
    description: 'Históricos listados com sucesso',
    type: [HistoricoRespostaDto],
  })
  @Get()
  async listar(): Promise<Historico[]> {
    return this.historicoService.listar();
  }

  @ApiOperation({ summary: 'Buscar histórico por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID do histórico',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Histórico encontrado',
    type: HistoricoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Histórico não encontrado' })
  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Historico> {
    return this.historicoService.buscarPorId(id);
  }

  @ApiOperation({ summary: 'Cadastrar histórico' })
  @ApiResponse({
    status: 201,
    description: 'Histórico cadastrado com sucesso',
    type: HistoricoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Objeto não encontrado' })
  @Post()
  async adicionar(
    @Body() dados: CriarHistoricoDto,
  ): Promise<Historico> {
    return this.historicoService.adicionar(dados);
  }

  @ApiOperation({ summary: 'Atualizar histórico' })
  @ApiParam({
    name: 'id',
    description: 'UUID do histórico',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Histórico atualizado com sucesso',
    type: HistoricoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({
    status: 404,
    description: 'Histórico ou objeto não encontrado',
  })
  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarHistoricoDto,
  ): Promise<Historico> {
    return this.historicoService.atualizar(id, dados);
  }

  @ApiOperation({ summary: 'Excluir histórico' })
  @ApiParam({
    name: 'id',
    description: 'UUID do histórico',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Histórico excluído com sucesso',
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Histórico não encontrado' })
  @Delete(':id')
  async remover(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.historicoService.remover(id);
  }
}