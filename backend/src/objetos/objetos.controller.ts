import {
  Controller,
  Get,
  Query,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
} from '@nestjs/swagger';

import { ObjetoRespostaDto } from './dto/objeto-resposta.dto.js';
import { ListarObjetosQueryDto } from './dto/listar-objetos-query.dto.js';
import { paraObjetoResposta } from './dto/objeto-resposta.mapper.js';
import { ListarObjetosService } from './listar-objetos.service.js';
import { ObjetosPaginadosRespostaDto } from './dto/objetos-paginados-resposta.dto.js';

@ApiTags('Objetos')
@Controller('objetos')
export class ObjetosController {
  constructor(
    private readonly listarObjetosService: ListarObjetosService,
  ) { }

  @ApiOperation({
    summary: 'Listar objetos',
    description: 'Lista objetos com paginação e filtros opcionais.',
  })
  @ApiQuery({ name: 'page', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'nome', required: false, type: String })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: ['encontrado', 'devolvido'],
  })
  @ApiQuery({
    name: 'categoriaId',
    required: false,
    type: String,
  })
  @ApiQuery({
    name: 'localId',
    required: false,
    type: String,
  })
  @ApiResponse({ 
    status: 200,
    description: 'Objetos listados com sucesso',
    type: ObjetosPaginadosRespostaDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Parâmetros inválidos'
  })

  @Get()
  async listar(
    @Query() query: ListarObjetosQueryDto,
  ): Promise<{
    objetos: ObjetoRespostaDto[];
    total: number;
    pagina: number;
    limite: number;
    totalPaginas: number;
  }> {
    const { page, limit } = query;

    const { objetos, total } =
      await this.listarObjetosService.listar(query);

    return {
      objetos: objetos.map((objeto) =>
        paraObjetoResposta(objeto),
      ),
      total,
      pagina: page,
      limite: limit,
      totalPaginas: Math.ceil(total / limit),
    };
  }
}
