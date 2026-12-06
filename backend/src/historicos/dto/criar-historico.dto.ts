import {
  IsUUID,
  IsString,
  IsNotEmpty,
  IsDate,
  Matches,
  ValidateIf,
} from 'class-validator';

import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CriarHistoricoDto {
  @ApiProperty({
    description: 'Identificador do objeto vinculado',
    format: 'uuid',
  })
  @IsUUID()
  objetoId: string;

  @ApiProperty({
    description: 'Ação registrada no histórico',
    example: 'Objeto devolvido',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  acao: string;

  @ApiProperty({
    description: 'Data da ação registrada',
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  @Type(() => Date)
  @IsDate()
  data: Date;

  @ApiPropertyOptional({
    description: 'Observação adicional sobre a ação',
    example: 'Objeto entregue ao proprietário',
  })
  @ValidateIf((_, valor) => valor !== undefined)
  @IsString()
  observacao?: string;
}