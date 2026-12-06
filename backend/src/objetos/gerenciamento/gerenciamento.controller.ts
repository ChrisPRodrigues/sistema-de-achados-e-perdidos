import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

import { GerenciamentoService } from './gerenciamento.service.js';
import { AtualizarObjetoDto } from '../dto/atualizar-objeto.dto.js';
import { RegistrarDevolucaoDto } from '../../devolucoes/dto/registrar-devolucao.dto.js';
import { ObjetoRespostaDto } from '../dto/objeto-resposta.dto.js';
import { paraObjetoResposta } from '../dto/objeto-resposta.mapper.js';

import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../../auth/guards/roles.guard.js';
import { Roles } from '../../auth/decorators/roles.decorator.js';

import { UsuarioAtual } from '../../auth/decorators/usuario-atual.decorator.js';
import type { UsuarioAutenticado } from '../../auth/decorators/usuario-atual.decorator.js';

@ApiTags('Objetos')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'Usuário não autenticado' })
@ApiResponse({ status: 403, description: 'Acesso não autorizado' })
@Controller('objetos')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('docente')
export class GerenciamentoController {
  constructor(
    private readonly gerenciamentoService: GerenciamentoService,
  ) { }

  @ApiOperation({ summary: 'Atualizar objeto' })
  @ApiParam({ name: 'id', description: 'UUID do objeto' })
  @ApiResponse({
    status: 200,
    description: 'Objeto atualizado com sucesso',
    type: ObjetoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Objeto não encontrado' })
  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarObjetoDto,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<ObjetoRespostaDto> {
    const objetoAtualizado =
      await this.gerenciamentoService.atualizar(
        id,
        dados,
        usuario,
      );

    return paraObjetoResposta(objetoAtualizado);
  }

  @ApiOperation({ summary: 'Excluir objeto' })
  @ApiParam({ name: 'id', description: 'UUID do objeto' })
  @ApiResponse({ status: 204, description: 'Objeto excluído com sucesso' })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Objeto não encontrado' })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remover(
    @Param('id', ParseUUIDPipe) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<void> {
    return this.gerenciamentoService.remover(
      id,
      usuario,
    );
  }

  @ApiOperation({ summary: 'Registrar devolução do objeto' })
  @ApiParam({ name: 'id', description: 'UUID do objeto' })
  @ApiResponse({
    status: 200,
    description: 'Devolução registrada com sucesso',
    type: ObjetoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Objeto não encontrado' })
  @Patch(':id/devolucao')
  async devolver(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: RegistrarDevolucaoDto,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<ObjetoRespostaDto> {
    const objetoDevolvido =
      await this.gerenciamentoService.devolver(
        id,
        usuario,
        dados.observacao,
      );

    return paraObjetoResposta(objetoDevolvido);
  }
}