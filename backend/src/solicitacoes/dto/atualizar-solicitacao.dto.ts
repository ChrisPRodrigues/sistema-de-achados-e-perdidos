import {
  IsIn,
  IsOptional,
  IsUUID,
} from 'class-validator';

import { ApiPropertyOptional } from '@nestjs/swagger';

export class AtualizarSolicitacaoDto {
  @ApiPropertyOptional({
    description:
      'Identificador do novo objeto. Alteração permitida apenas em solicitações pendentes.',
    format: 'uuid',
  })
  @IsOptional()
  @IsUUID()
  objetoId?: string;

  @ApiPropertyOptional({
    description:
      'Status da solicitação. Alteração exclusiva para docentes.',
    enum: ['pendente', 'aprovada', 'recusada'],
    example: 'aprovada',
  })
  @IsOptional()
  @IsIn(['pendente', 'aprovada', 'recusada'])
  status?: 'pendente' | 'aprovada' | 'recusada';
}