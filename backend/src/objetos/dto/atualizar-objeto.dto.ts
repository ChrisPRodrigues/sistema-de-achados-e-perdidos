import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

import {
  IsDate,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
} from 'class-validator';

export class AtualizarObjetoDto {
  @ApiPropertyOptional({
    example: 'Garrafa de água',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(150)
  nome?: string;

  @ApiPropertyOptional({
    example: 'Garrafa azul de 500 ml',
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  descricao?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  categoriaId?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  localId?: string;

  @ApiPropertyOptional({
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dataEncontrado?: Date;
}