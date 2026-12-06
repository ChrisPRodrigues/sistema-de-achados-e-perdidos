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

import { CategoriasService } from './categorias.service.js';
import { CriarCategoriaDto } from './dto/criar-categoria.dto.js';
import { AtualizarCategoriaDto } from './dto/atualizar-categoria.dto.js';
import { CategoriaEntity } from './entities/categoria.entity.js';
import { CategoriaRespostaDto } from './dto/categoria-resposta.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('categorias')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  private paraResposta(
    categoria: CategoriaEntity,
  ): CategoriaRespostaDto {
    return {
      id: categoria.id,
      nome: categoria.nome,
      descricao: categoria.descricao,
    };
  }

  @Post()
  @Roles('docente')
  async criar(
    @Body() dados: CriarCategoriaDto,
  ): Promise<CategoriaRespostaDto> {
    const novaCategoria = await this.categoriasService.criar(dados);

    return this.paraResposta(novaCategoria);
  }

  @Get()
  async listar(): Promise<CategoriaRespostaDto[]> {
    const categorias = await this.categoriasService.listar();

    return categorias.map((categoria) => this.paraResposta(categoria));
  }

  @Get(':id')
  async buscarPorId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<CategoriaRespostaDto> {
    const categoria = await this.categoriasService.buscarPorId(id);

    return this.paraResposta(categoria);
  }

  @Patch(':id')
  @Roles('docente')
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

  @Delete(':id')
  @Roles('docente')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remover(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<void> {
    await this.categoriasService.remover(id);
  }
}