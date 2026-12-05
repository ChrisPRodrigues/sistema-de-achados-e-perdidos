import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import { LocaisService } from './locais.service.js';
import { LocalEntity } from './entities/local.entity.js';
import { CriarLocalDto } from './dto/criar-local.dto.js';
import { AtualizarLocalDto } from './dto/atualizar-local.dto.js';
import { LocalRespostaDto } from './dto/local-resposta.dto.js';

@Controller('locais')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LocaisController {
  constructor(
    private readonly locaisService: LocaisService,
  ) {}

  private paraResposta(
    local: LocalEntity,
  ): LocalRespostaDto {
    return {
      id: local.id,
      nome: local.nome,
      descricao: local.descricao,
    };
  }

  @Get()
  listar(): Promise<LocalRespostaDto[]> {
    return this.locaisService.listar().then((locais) =>
      locais.map((local) => this.paraResposta(local)),
    );
  }

  @Get(':id')
  buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<LocalRespostaDto> {
    return this.locaisService.buscarPorId(id).then(
      (local) => this.paraResposta(local),
    );
  }

  @Post()
  @Roles('docente')
  adicionar(
    @Body() dados: CriarLocalDto,
  ): Promise<LocalRespostaDto> {
    return this.locaisService.adicionar(dados).then((local) =>
      this.paraResposta(local),
    );
  }

  @Patch(':id')
  @Roles('docente')
  atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarLocalDto,
  ): Promise<LocalRespostaDto> {
    return this.locaisService.atualizar(id, dados).then((local) =>
      this.paraResposta(local),
    );
  }

  @Delete(':id')
  @Roles('docente')
  @HttpCode(HttpStatus.NO_CONTENT)
  remover(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    return this.locaisService.remover(id);
  }
}