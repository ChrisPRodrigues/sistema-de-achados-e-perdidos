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
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

import { CategoriasService } from './categorias.service.js';
import { CriarCategoriaDto } from './dto/criar-categoria.dto.js';
import { AtualizarCategoriaDto } from './dto/atualizar-categoria.dto.js';
import { CategoriaEntity } from './entities/categoria.entity.js';
import { CategoriaRespostaDto } from './dto/categoria-resposta.dto.js';

@ApiTags('Categorias')
@ApiBearerAuth()
@ApiResponse({
  status: 401,
  description: 'Usuário não autenticado',
})
@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) { }

  private paraResposta(
    categoria: CategoriaEntity,
  ): CategoriaRespostaDto {
    return {
      id: categoria.id,
      nome: categoria.nome,
      descricao: categoria.descricao,
    };
  }

  @ApiOperation({
    summary: 'Cadastrar categoria',
    description: 'Operação exclusiva para docentes.',
  })
  @ApiResponse({
    status: 201,
    description: 'Categoria cadastrada com sucesso',
    type: CategoriaRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 403, description: 'Acesso negado' })
  @ApiResponse({ status: 409, description: 'Categoria já cadastrada' })
  @Post()
  async criar(
    @Body() dados: CriarCategoriaDto,
  ): Promise<CategoriaRespostaDto> {
    const novaCategoria = await this.categoriasService.criar(dados);

    return this.paraResposta(novaCategoria);
  }

  @ApiOperation({ summary: 'Listar categorias' })
  @ApiResponse({
    status: 200,
    description: 'Categorias listadas com sucesso',
    type: [CategoriaRespostaDto],
  })
  @Get()
  async listar(): Promise<CategoriaRespostaDto[]> {
    const categorias = await this.categoriasService.listar();

    return categorias.map((categoria) => this.paraResposta(categoria));
  }

  @ApiOperation({ summary: 'Buscar categoria por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID da categoria',
    format: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Categoria localizada',
    type: CategoriaRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'UUID inválido' })
  @ApiResponse({ status: 404, description: 'Categoria não encontrada' })
  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<CategoriaRespostaDto> {
    const categoria = await this.categoriasService.buscarPorId(id);

    return this.paraResposta(categoria);
  }

  @ApiOperation({
    summary: 'Atualizar categoria',
    description: 'Operação exclusiva para docentes.',
  })
  @ApiParam({ name: 'id', description: 'UUID da categoria', format: 'uuid' })
  @ApiResponse({
    status: 200,
    description: 'Categoria atualizada com sucesso',
    type: CategoriaRespostaDto,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 403, description: 'Acesso negado' })
  @ApiResponse({ status: 404, description: 'Categoria não encontrada' })
  @ApiResponse({ status: 409, description: 'Categoria já cadastrada' })
  @Patch(':id')
  async atualizar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dados: AtualizarCategoriaDto,
  ): Promise<CategoriaRespostaDto> {
    const categoriaAtualizada = await this.categoriasService.atualizar(
      id,
      dados,
    );

    return this.paraResposta(categoriaAtualizada);
  }

  @ApiOperation({
  summary: 'Excluir categoria',
  description: 'Operação exclusiva para docentes.',
})
@ApiParam({ name: 'id', description: 'UUID da categoria', format: 'uuid' })
@ApiResponse({ status: 204, description: 'Categoria excluída com sucesso' })
@ApiResponse({ status: 400, description: 'UUID inválido' })
@ApiResponse({ status: 403, description: 'Acesso negado' })
@ApiResponse({ status: 404, description: 'Categoria não encontrada' })
@ApiResponse({
  status: 409,
  description: 'Categoria associada a objetos',
})
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remover(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.categoriasService.remover(id);
  }
}