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

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import type { Comprovante } from './comprovante.interface.js';
import { ComprovanteService } from './comprovante.service.js';
import { CriarComprovanteDto } from './dto/criar-comprovante.dto.js';
import { AtualizarComprovanteDto } from './dto/atualizar-comprovante.dto.js';
import { ComprovanteRespostaDto } from './dto/comprovante-resposta.dto.js';

@ApiTags('Comprovantes')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Usuário não autenticado',
})
@ApiResponse({
  status: 403,
  description: 'Acesso restrito aos docentes',
})
@Controller('comprovantes')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('docente')
export class ComprovanteController {
  constructor(
    private readonly comprovanteService: ComprovanteService,
  ) { }

  private paraResposta(
    comprovante: Comprovante,
  ): ComprovanteRespostaDto {
    return {
      id: comprovante.id,
      objetoId: comprovante.objetoId,
      descricao: comprovante.descricao,
      dataRegistro: comprovante.dataRegistro,
    };
  }

  @ApiOperation({
    summary: 'Listar comprovantes',
    description: 'Operação exclusiva para docentes.',
  })
  @ApiResponse({
    status: 200,
    description: 'Comprovantes listados com sucesso',
    type: [ComprovanteRespostaDto],
  })
  @Get()
  async listar(): Promise<ComprovanteRespostaDto[]> {
    const comprovantes = await this.comprovanteService.listar();

    return comprovantes.map((comprovante) =>
      this.paraResposta(comprovante),
    );
  }

  @ApiOperation({ summary: 'Buscar comprovante por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID do comprovante',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Comprovante encontrado',
    type: ComprovanteRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Comprovante não encontrado' })
  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ComprovanteRespostaDto> {
    const comprovante =
      await this.comprovanteService.buscarPorId(id);

    return this.paraResposta(comprovante);
  }

  @ApiOperation({ summary: 'Cadastrar comprovante' })
  @ApiResponse({
    status: 201,
    description: 'Comprovante cadastrado com sucesso',
    type: ComprovanteRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Objeto não encontrado' })
  @Post()
  async adicionar(
    @Body() dados: CriarComprovanteDto,
  ): Promise<ComprovanteRespostaDto> {
    const comprovante =
      await this.comprovanteService.adicionar(dados);

    return this.paraResposta(comprovante);
  }

  @ApiOperation({ summary: 'Atualizar comprovante' })
  @ApiParam({
    name: 'id',
    description: 'UUID do comprovante',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Comprovante atualizado com sucesso',
    type: ComprovanteRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({
    status: 404,
    description: 'Comprovante ou objeto não encontrado',
  })
  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarComprovanteDto,
  ): Promise<ComprovanteRespostaDto> {
    const comprovante =
      await this.comprovanteService.atualizar(id, dados);

    return this.paraResposta(comprovante);
  }

  @ApiOperation({ summary: 'Excluir comprovante' })
  @ApiParam({
    name: 'id',
    description: 'UUID do comprovante',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Comprovante excluído com sucesso',
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Comprovante não encontrado' })
  @Delete(':id')
  async remover(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.comprovanteService.remover(id);
  }
}