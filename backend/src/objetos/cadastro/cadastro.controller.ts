import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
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

import { CadastroService } from './cadastro.service.js';
import { CriarObjetoDto } from '../dto/criar-objeto.dto.js';
import { ObjetoRespostaDto } from '../dto/objeto-resposta.dto.js';
import { paraObjetoResposta } from '../dto/objeto-resposta.mapper.js';

import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../../auth/guards/roles.guard.js';
import { Roles } from '../../auth/decorators/roles.decorator.js';

import { UsuarioAtual } from '../../auth/decorators/usuario-atual.decorator.js';
import type { UsuarioAutenticado } from '../../auth/decorators/usuario-atual.decorator.js';

@ApiTags('Objetos')
@Controller('objetos')
export class CadastroController {
  constructor(
    private readonly cadastroService: CadastroService,
  ) { }

  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cadastrar objeto encontrado' })
  @ApiResponse({
    status: 201,
    description: 'Objeto cadastrado com sucesso',
    type: ObjetoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 401, description: 'Usuário não autenticado' })
  @ApiResponse({ status: 403, description: 'Acesso restrito aos docentes' })
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('docente')
  async cadastrar(
    @Body() dados: CriarObjetoDto,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<ObjetoRespostaDto> {
    const novoObjeto =
      await this.cadastroService.cadastrar(
        dados,
        usuario,
      );

    return paraObjetoResposta(novoObjeto);
  }

  @ApiOperation({ summary: 'Buscar objeto por ID' })
  @ApiParam({
    name: 'id',
    description: 'Identificador UUID do objeto',
  })
  @ApiResponse({
    status: 200,
    description: 'Objeto localizado',
    type: ObjetoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Objeto não encontrado' })
  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ObjetoRespostaDto> {
    const objeto =
      await this.cadastroService.buscarPorId(id);

    return paraObjetoResposta(objeto);
  }
}