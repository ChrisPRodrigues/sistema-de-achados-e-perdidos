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

export class AtualizarComprovanteDto {
  @ApiPropertyOptional({
    description: 'Identificador do objeto vinculado',
    format: 'uuid',
  })
  @ValidateIf((_, valor) => valor !== undefined)
  @IsUUID()
  objetoId?: string;

  @ApiPropertyOptional({
    description: 'Nova descrição do comprovante',
    example: 'Comprovante de entrega atualizado',
  })
  @ValidateIf((_, valor) => valor !== undefined)
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  descricao?: string;

  @ApiPropertyOptional({
    description: 'Nova data de registro',
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  @ValidateIf((_, valor) => valor !== undefined)
  @Type(() => Date)
  @IsDate()
  dataRegistro?: Date;
}