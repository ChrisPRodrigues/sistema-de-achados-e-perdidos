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

import {
  UsuarioAtual,
  type UsuarioAutenticado,
} from '../auth/decorators/usuario-atual.decorator.js';

import { verificarPropriedade } from '../auth/utils/propriedade.js';
import { UsuariosService } from './usuarios.service.js';
import { UsuarioEntity } from './entities/usuario.entity.js';
import { AtualizarUsuarioDto } from './dto/atualizar-usuario.dto.js';
import { UsuarioRespostaDto } from './dto/usuario-resposta.dto.js';

@ApiTags('Usuários')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Usuário não autenticado',
})
@Controller('usuarios')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsuariosController {
  constructor(
    private readonly usuariosService: UsuariosService,
  ) { }

  private paraResposta(
    usuario: UsuarioEntity,
  ): UsuarioRespostaDto {
    return {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo,
    };
  }

  @ApiOperation({
    summary: 'Listar usuários',
    description: 'Operação exclusiva para docentes.',
  })
  @ApiResponse({
    status: 403,
    description: 'Acesso restrito aos docentes',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuários listados com sucesso',
    type: [UsuarioRespostaDto],
  })
  @Get()
  @Roles('docente')
  async listar(): Promise<UsuarioRespostaDto[]> {
    const usuarios = await this.usuariosService.listar();

    return usuarios.map((usuario) => this.paraResposta(usuario));
  }

  @ApiOperation({
    summary: 'Buscar usuário por ID',
    description:
    'Alunos podem consultar apenas a própria conta. Docentes podem consultar outros usuários.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID do usuário',
    format: 'uuid',
  })
  @ApiResponse({
    status: 403,
    description: 'Sem permissão para consultar este usuário',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário encontrado',
    type: UsuarioRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
    @UsuarioAtual() usuarioAtual: UsuarioAutenticado,
  ): Promise<UsuarioRespostaDto> {
    verificarPropriedade(usuarioAtual, id, true);

    const usuario = await this.usuariosService.buscarPorId(id);

    return this.paraResposta(usuario);
  }

  @ApiOperation({
    summary: 'Atualizar usuário',
    description:
    'Permite atualizar o nome e o e-mail da própria conta, sem alterar o perfil.',
  })
  @ApiParam({ name: 'id', description: 'UUID do usuário', format: 'uuid' })
  @ApiResponse({
    status: 403,
    description: 'Não é permitido atualizar contas de terceiros',
  })
  @ApiResponse({
    status: 409,
    description: 'E-mail já cadastrado',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário atualizado com sucesso',
    type: UsuarioRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarUsuarioDto,
    @UsuarioAtual() usuarioAtual: UsuarioAutenticado,
  ): Promise<UsuarioRespostaDto> {
    verificarPropriedade(usuarioAtual, id);

    const usuarioAtualizado =
      await this.usuariosService.atualizar(id, dados);

    return this.paraResposta(usuarioAtualizado);
  }

  @ApiOperation({
    summary: 'Excluir usuário',
    description: 'Permite excluir apenas a própria conta.',
  })
  @ApiParam({ name: 'id', description: 'UUID do usuário', format: 'uuid' })
  @ApiResponse({
    status: 403,
    description: 'Não é permitido excluir contas de terceiros',
  })
  @ApiResponse({ status: 204, description: 'Usuário excluído com sucesso' })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @ApiResponse({
    status: 409,
    description: 'Usuário possui objetos ou devoluções vinculados',
  })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remover(
    @Param('id', ParseUUIDPipe) id: string,
    @UsuarioAtual() usuarioAtual: UsuarioAutenticado,
  ): Promise<void> {
    verificarPropriedade(usuarioAtual, id);

    await this.usuariosService.remover(id);
  }
}