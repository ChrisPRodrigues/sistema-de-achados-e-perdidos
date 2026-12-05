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

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import type { Comprovante } from './comprovante.interface.js';
import { ComprovanteService } from './comprovante.service.js';
import { CriarComprovanteDto } from './dto/criar-comprovante.dto.js';
import { AtualizarComprovanteDto } from './dto/atualizar-comprovante.dto.js';
import { ComprovanteRespostaDto } from './dto/comprovante-resposta.dto.js';

@Controller('comprovantes')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('docente')
export class ComprovanteController {
  constructor(
    private readonly comprovanteService: ComprovanteService,
  ) {}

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

  @Get()
  async listar(): Promise<ComprovanteRespostaDto[]> {
    const comprovantes = await this.comprovanteService.listar();

    return comprovantes.map((comprovante) =>
      this.paraResposta(comprovante),
    );
  }

  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ComprovanteRespostaDto> {
    const comprovante =
      await this.comprovanteService.buscarPorId(id);

    return this.paraResposta(comprovante);
  }

  @Post()
  async adicionar(
    @Body() dados: CriarComprovanteDto,
  ): Promise<ComprovanteRespostaDto> {
    const comprovante =
      await this.comprovanteService.adicionar(dados);

    return this.paraResposta(comprovante);
  }

  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarComprovanteDto,
  ): Promise<ComprovanteRespostaDto> {
    const comprovante =
      await this.comprovanteService.atualizar(id, dados);

    return this.paraResposta(comprovante);
  }

  @Delete(':id')
  async remover(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.comprovanteService.remover(id);
  }
}