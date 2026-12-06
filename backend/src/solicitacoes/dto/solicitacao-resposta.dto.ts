import { ApiProperty } from '@nestjs/swagger';

export class SolicitacaoRespostaDto {
  @ApiProperty({
    description: 'Identificador da solicitação',
    format: 'uuid',
  })
  id: string;

  @ApiProperty({
    description: 'Identificador do usuário solicitante',
    format: 'uuid',
  })
  usuarioId: string;

  @ApiProperty({
    description: 'Identificador do objeto solicitado',
    format: 'uuid',
  })
  objetoId: string;

  @ApiProperty({
    description: 'Status atual da solicitação',
    enum: ['pendente', 'aprovada', 'recusada'],
    example: 'pendente',
  })
  status: 'pendente' | 'aprovada' | 'recusada';
}