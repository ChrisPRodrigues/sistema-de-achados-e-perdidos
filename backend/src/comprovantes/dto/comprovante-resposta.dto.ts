import { ApiProperty } from '@nestjs/swagger';

export class ComprovanteRespostaDto {
  @ApiProperty({
    description: 'Identificador do comprovante',
    format: 'uuid',
  })
  id: string;

  @ApiProperty({
    description: 'Identificador do objeto vinculado',
    format: 'uuid',
  })
  objetoId: string;

  @ApiProperty({
    description: 'Descrição do comprovante',
    example: 'Comprovante de entrega do objeto',
  })
  descricao: string;

  @ApiProperty({
    description: 'Data de registro',
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  dataRegistro: Date;
}