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

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

import { LocaisService } from './locais.service.js';
import { LocalEntity } from './entities/local.entity.js';
import { CriarLocalDto } from './dto/criar-local.dto.js';
import { AtualizarLocalDto } from './dto/atualizar-local.dto.js';
import { LocalRespostaDto } from './dto/local-resposta.dto.js';

@ApiTags('Locais')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Usuário não autenticado',
})
@Controller('locais')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LocaisController {
  constructor(
    private readonly locaisService: LocaisService,
  ) { }

  private paraResposta(
    local: LocalEntity,
  ): LocalRespostaDto {
    return {
      id: local.id,
      nome: local.nome,
      descricao: local.descricao,
    };
  }

  @ApiOperation({ summary: 'Listar locais' })
  @ApiResponse({
    status: 200,
    description: 'Locais listados com sucesso',
    type: [LocalRespostaDto],
  })
  @Get()
  listar(): Promise<LocalRespostaDto[]> {
    return this.locaisService.listar().then((locais) =>
      locais.map((local) => this.paraResposta(local)),
    );
  }

  @ApiOperation({ summary: 'Buscar local por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID do local',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Local encontrado',
    type: LocalRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Local não encontrado' })
  @Get(':id')
  buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<LocalRespostaDto> {
    return this.locaisService.buscarPorId(id).then(
      (local) => this.paraResposta(local),
    );
  }

  @ApiOperation({
    summary: 'Cadastrar local',
    description: 'Operação exclusiva para docentes.',
  })
  @ApiResponse({
    status: 201,
    description: 'Local cadastrado com sucesso',
    type: LocalRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 403, description: 'Acesso negado' })
  @ApiResponse({ status: 409, description: 'Local já cadastrado' })
  @Post()
  @Roles('docente')
  adicionar(
    @Body() dados: CriarLocalDto,
  ): Promise<LocalRespostaDto> {
    return this.locaisService.adicionar(dados).then((local) =>
      this.paraResposta(local),
    );
  }

  @ApiOperation({
    summary: 'Atualizar local',
    description: 'Operação exclusiva para docentes.',
  })
  @ApiParam({ name: 'id', description: 'UUID do local', format: 'uuid' })
  @ApiResponse({
    status: 200,
    description: 'Local atualizado com sucesso',
    type: LocalRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 403, description: 'Acesso negado' })
  @ApiResponse({ status: 404, description: 'Local não encontrado' })
  @ApiResponse({ status: 409, description: 'Local já cadastrado' })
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

  @ApiOperation({
    summary: 'Excluir local',
    description: 'Operação exclusiva para docentes.',
  })
  @ApiParam({ name: 'id', description: 'UUID do local', format: 'uuid' })
  @ApiResponse({ status: 204, description: 'Local excluído com sucesso' })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 403, description: 'Acesso negado' })
  @ApiResponse({ status: 404, description: 'Local não encontrado' })
  @ApiResponse({ status: 409, description: 'Local associado a objetos' })
  @Delete(':id')
  @Roles('docente')
  @HttpCode(HttpStatus.NO_CONTENT)
  remover(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    return this.locaisService.remover(id);
  }
}