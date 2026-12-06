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

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

import { DevolucaoService } from './devolucao.service.js';
import type { Devolucao } from './devolucao.interface.js';
import { CriarDevolucaoDto } from './dto/criar-devolucao.dto.js';
import { AtualizarDevolucaoDto } from './dto/atualizar-devolucao.dto.js';
import { DevolucaoRespostaDto } from './dto/devolucao-resposta.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import { UsuarioAtual } from '../auth/decorators/usuario-atual.decorator.js';
import type { UsuarioAutenticado } from '../auth/decorators/usuario-atual.decorator.js';

@ApiTags('Devoluções')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Usuário não autenticado',
})
@ApiResponse({
  status: 403,
  description: 'Operação não autorizada',
})
@Controller('devolucoes')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('docente')
export class DevolucaoController {
  constructor(
    private readonly devolucaoService: DevolucaoService,
  ) { }

  private paraResposta(
    devolucao: Devolucao,
  ): DevolucaoRespostaDto {
    return {
      id: devolucao.id,
      objetoId: devolucao.objetoId,
      usuarioId: devolucao.usuarioId,
      dataDevolucao: devolucao.dataDevolucao,
      observacao: devolucao.observacao,
    };
  }

  @ApiOperation({
    summary: 'Listar devoluções',
    description:
      'Lista as devoluções registradas pelo docente autenticado.',
  })
  @ApiResponse({
    status: 200,
    description: 'Devoluções listadas com sucesso',
    type: [DevolucaoRespostaDto],
  })
  @Get()
  async listar(
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<DevolucaoRespostaDto[]> {
    const devolucoes =
      await this.devolucaoService.listar(usuario);

    return devolucoes.map(
      (devolucao) => this.paraResposta(devolucao),
    );
  }

  @ApiOperation({
    summary: 'Buscar devolução por ID',
    description:
      'Permite consultar apenas devoluções registradas pelo próprio docente.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da devolução',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Devolução encontrada',
    type: DevolucaoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Devolução não encontrada' })
  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<DevolucaoRespostaDto> {
    const devolucao =
      await this.devolucaoService.buscarPorId(
        id,
        usuario,
      );

    return this.paraResposta(devolucao);
  }

  @ApiOperation({
    summary: 'Registrar devolução',
    description:
      'Registra a devolução e altera o status do objeto para devolvido.',
  })
  @ApiResponse({
    status: 201,
    description: 'Devolução registrada com sucesso',
    type: DevolucaoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Usuário ou objeto não encontrado' })
  @ApiResponse({
    status: 409,
    description: 'Objeto já devolvido ou com devolução registrada',
  })
  @Post()
  async adicionar(
    @Body() dados: CriarDevolucaoDto,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<DevolucaoRespostaDto> {
    const devolucao =
      await this.devolucaoService.adicionar(
        dados,
        usuario,
      );

    return this.paraResposta(devolucao);
  }

  @ApiOperation({
    summary: 'Atualizar devolução',
    description:
      'Permite alterar a observação de uma devolução registrada pelo próprio docente.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da devolução',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Devolução atualizada com sucesso',
    type: DevolucaoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Devolução não encontrada' })
  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarDevolucaoDto,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<DevolucaoRespostaDto> {
    const devolucao =
      await this.devolucaoService.atualizar(
        id,
        dados,
        usuario,
      );

    return this.paraResposta(devolucao);
  }

  @ApiOperation({
    summary: 'Excluir devolução',
    description:
      'Exclui uma devolução registrada pelo próprio docente e restaura o status do objeto para encontrado.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da devolução',
    format: 'uuid',
  })
  @ApiResponse({
    status: 204,
    description: 'Devolução excluída com sucesso',
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({
    status: 404,
    description: 'Devolução ou objeto não encontrado',
  })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remover(
    @Param('id', ParseUUIDPipe) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<void> {
    return this.devolucaoService.remover(
      id,
      usuario,
    );
  }
}