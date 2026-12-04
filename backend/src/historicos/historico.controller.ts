import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';

import type { Historico } from './historico.interface.js';
import { HistoricoService } from './historico.service.js';
import { CriarHistoricoDto } from './dto/criar-historico.dto.js';
import { AtualizarHistoricoDto } from './dto/atualizar-historico.dto.js';

@Controller('historicos')
export class HistoricoController {
  constructor(
    private readonly historicoService: HistoricoService,
  ) {}

  @Get()
  async listar(): Promise<Historico[]> {
    return this.historicoService.listar();
  }

  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Historico> {
    return this.historicoService.buscarPorId(id);
  }

  @Post()
  async adicionar(
    @Body() dados: CriarHistoricoDto,
  ): Promise<Historico> {
    return this.historicoService.adicionar(dados);
  }

  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarHistoricoDto,
  ): Promise<Historico> {
    return this.historicoService.atualizar(id, dados);
  }

  @Delete(':id')
  async remover(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.historicoService.remover(id);
  }
}