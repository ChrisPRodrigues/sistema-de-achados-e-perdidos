import {
  IsUUID,
  IsString,
  IsNotEmpty,
  IsDate,
  Matches,
  ValidateIf,
} from 'class-validator';

import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class AtualizarHistoricoDto {
  @ApiPropertyOptional({
    description: 'Identificador do objeto vinculado',
    format: 'uuid',
  })
  @ValidateIf((_, valor) => valor !== undefined)
  @IsUUID()
  objetoId?: string;

  @ApiPropertyOptional({
    description: 'Nova ação registrada',
    example: 'Objeto localizado',
  })
  @ValidateIf((_, valor) => valor !== undefined)
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  acao?: string;

  @ApiPropertyOptional({
    description: 'Nova data da ação',
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  @ValidateIf((_, valor) => valor !== undefined)
  @Type(() => Date)
  @IsDate()
  data?: Date;

  @ApiPropertyOptional({
    description: 'Nova observação',
    example: 'Registro atualizado pelo docente',
  })
  @ValidateIf((_, valor) => valor !== undefined)
  @IsString()
  observacao?: string;
}