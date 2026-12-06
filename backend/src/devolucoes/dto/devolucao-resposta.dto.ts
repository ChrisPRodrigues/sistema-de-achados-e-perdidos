import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class DevolucaoRespostaDto {
  @ApiProperty({
    description: 'Identificador da devolução',
    format: 'uuid',
  })
  id: string;

  @ApiProperty({
    description: 'Identificador do objeto devolvido',
    format: 'uuid',
  })
  objetoId: string;

  @ApiProperty({
    description: 'Identificador do docente responsável',
    format: 'uuid',
  })
  usuarioId: string;

  @ApiProperty({
    description: 'Data de registro da devolução',
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  dataDevolucao: Date;

  @ApiPropertyOptional({
    description: 'Observação sobre a devolução',
    type: String,
    nullable: true,
    example: 'Objeto entregue ao proprietário',
  })
  observacao?: string | null;
}