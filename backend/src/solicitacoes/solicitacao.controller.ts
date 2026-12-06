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

import { SolicitacaoService } from './solicitacao.service.js';
import { CriarSolicitacaoDto } from './dto/criar-solicitacao.dto.js';
import { AtualizarSolicitacaoDto } from './dto/atualizar-solicitacao.dto.js';
import { SolicitacaoRespostaDto } from './dto/solicitacao-resposta.dto.js';
import type { Solicitacao } from './models/solicitacao/solicitacao.interface.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { UsuarioAtual } from '../auth/decorators/usuario-atual.decorator.js';
import type { UsuarioAutenticado } from '../auth/decorators/usuario-atual.decorator.js';

@ApiTags('Solicitações')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Usuário não autenticado',
})
@Controller('solicitacoes')
@UseGuards(JwtAuthGuard)
export class SolicitacaoController {
  constructor(
    private readonly solicitacaoService: SolicitacaoService,
  ) { }

  private paraResposta(
    solicitacao: Solicitacao,
  ): SolicitacaoRespostaDto {
    return {
      id: solicitacao.id,
      usuarioId: solicitacao.usuarioId,
      objetoId: solicitacao.objetoId,
      status: solicitacao.status,
    };
  }

  @ApiOperation({
    summary: 'Listar solicitações',
    description:
      'Alunos visualizam apenas suas solicitações. Docentes visualizam todas.',
  })
  @ApiResponse({
    status: 200,
    description: 'Solicitações listadas com sucesso',
    type: [SolicitacaoRespostaDto],
  })
  @Get()
  async listar(
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<SolicitacaoRespostaDto[]> {
    const solicitacoes =
      await this.solicitacaoService.listar(usuario);

    return solicitacoes.map((solicitacao) =>
      this.paraResposta(solicitacao),
    );
  }

  @ApiOperation({
    summary: 'Cadastrar solicitação',
    description:
      'Cria uma solicitação vinculada ao usuário autenticado, com status pendente.',
  })
  @ApiResponse({
    status: 201,
    description: 'Solicitação cadastrada com sucesso',
    type: SolicitacaoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Usuário ou objeto não encontrado' })
  @ApiResponse({ status: 409, description: 'Solicitação duplicada' })
  @Post()
  async cadastrar(
    @Body() dados: CriarSolicitacaoDto,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<SolicitacaoRespostaDto> {
    const solicitacao =
      await this.solicitacaoService.cadastrar(dados, usuario);

    return this.paraResposta(solicitacao);
  }

  @ApiOperation({
    summary: 'Buscar solicitação por ID',
    description:
      'Permite a consulta pelo proprietário da solicitação ou por docentes.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da solicitação',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Solicitação encontrada',
    type: SolicitacaoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 403, description: 'Acesso não autorizado' })
  @ApiResponse({ status: 404, description: 'Solicitação não encontrada' })
  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<SolicitacaoRespostaDto> {
    const solicitacao =
      await this.solicitacaoService.buscarPorId(id, usuario);

    return this.paraResposta(solicitacao);
  }

  @ApiOperation({
    summary: 'Atualizar solicitação',
    description:
      'Alunos podem alterar apenas suas solicitações pendentes. Somente docentes podem alterar o status. O objeto só pode ser alterado enquanto a solicitação estiver pendente.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da solicitação',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Solicitação atualizada com sucesso',
    type: SolicitacaoRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 403, description: 'Operação não autorizada' })
  @ApiResponse({ status: 404, description: 'Solicitação ou objeto não encontrado' })
  @ApiResponse({ status: 409, description: 'Solicitação duplicada' })
  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarSolicitacaoDto,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<SolicitacaoRespostaDto> {
    const solicitacao =
      await this.solicitacaoService.atualizar(
        id,
        dados,
        usuario,
      );

    return this.paraResposta(solicitacao);
  }

  @ApiOperation({
    summary: 'Excluir solicitação',
    description:
      'Alunos podem excluir apenas suas solicitações pendentes. Docentes podem excluir solicitações de outros usuários.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID da solicitação',
    format: 'uuid',
  })
  @ApiResponse({ status: 204, description: 'Solicitação excluída com sucesso' })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 403, description: 'Operação não autorizada' })
  @ApiResponse({ status: 404, description: 'Solicitação não encontrada' })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remover(
    @Param('id', ParseUUIDPipe) id: string,
    @UsuarioAtual() usuario: UsuarioAutenticado,
  ): Promise<void> {
    await this.solicitacaoService.remover(id, usuario);
  }
}