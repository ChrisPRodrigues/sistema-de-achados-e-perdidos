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

@Controller('historicos')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('docente')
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