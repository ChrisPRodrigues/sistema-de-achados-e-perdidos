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
@UseGuards(JwtAuthGuard)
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

  @ApiOperation({ summary: 'Listar usuários' })
  @ApiResponse({
    status: 200,
    description: 'Usuários listados com sucesso',
    type: [UsuarioRespostaDto],
  })
  @Get()
  async listar(): Promise<UsuarioRespostaDto[]> {
    const usuarios = await this.usuariosService.listar();

    return usuarios.map((usuario) => this.paraResposta(usuario));
  }

  @ApiOperation({ summary: 'Buscar usuário por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID do usuário',
    format: 'uuid',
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
  ): Promise<UsuarioRespostaDto> {
    const usuario = await this.usuariosService.buscarPorId(id);

    return this.paraResposta(usuario);
  }

  @ApiOperation({
    summary: 'Atualizar usuário',
    description: 'Permite atualizar nome e e-mail, sem alterar o perfil.',
  })
  @ApiParam({ name: 'id', description: 'UUID do usuário', format: 'uuid' })
  @ApiResponse({
    status: 200,
    description: 'Usuário atualizado com sucesso',
    type: UsuarioRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Usuário não encontrado' })
  @ApiResponse({ status: 409, description: 'E-mail já cadastrado' })
  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarUsuarioDto,
  ): Promise<UsuarioRespostaDto> {
    const usuarioAtualizado = await this.usuariosService.atualizar(id, dados);

    return this.paraResposta(usuarioAtualizado);
  }

  @ApiOperation({ summary: 'Excluir usuário' })
  @ApiParam({ name: 'id', description: 'UUID do usuário', format: 'uuid' })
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
  ): Promise<void> {
    await this.usuariosService.remover(id);
  }
}
