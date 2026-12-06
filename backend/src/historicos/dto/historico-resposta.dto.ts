import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class HistoricoRespostaDto {
  @ApiProperty({
    description: 'Identificador do histórico',
    format: 'uuid',
  })
  id: string;

  @ApiProperty({
    description: 'Identificador do objeto vinculado',
    format: 'uuid',
  })
  objetoId: string;

  @ApiProperty({
    description: 'Ação registrada',
    example: 'Objeto devolvido',
  })
  acao: string;

  @ApiProperty({
    description: 'Data da ação',
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  data: Date;

  @ApiPropertyOptional({
    description: 'Observação adicional',
    example: 'Objeto entregue ao proprietário',
  })
  observacao?: string;
}