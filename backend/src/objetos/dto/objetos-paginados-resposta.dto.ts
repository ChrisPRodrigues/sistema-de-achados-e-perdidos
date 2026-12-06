import { ApiProperty } from '@nestjs/swagger';
import { ObjetoRespostaDto } from './objeto-resposta.dto.js';

export class ObjetosPaginadosRespostaDto {
  @ApiProperty({
    description: 'Lista de objetos encontrados',
    type: [ObjetoRespostaDto],
  })
  objetos: ObjetoRespostaDto[];

  @ApiProperty({
    description: 'Total de registros encontrados',
    example: 50,
  })
  total: number;

  @ApiProperty({
    description: 'Página atual',
    example: 1,
  })
  pagina: number;

  @ApiProperty({
    description: 'Limite de registros por página',
    example: 10,
  })
  limite: number;

  @ApiProperty({
    description: 'Total de páginas disponíveis',
    example: 5,
  })
  totalPaginas: number;
}