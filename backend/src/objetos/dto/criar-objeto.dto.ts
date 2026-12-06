import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

import {
  IsDate,
  IsNotEmpty,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
} from 'class-validator';

export class CriarObjetoDto {
  @ApiProperty({
    description: 'Nome do objeto encontrado',
    example: 'Garrafa de água',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(150)
  nome: string;

  @ApiProperty({
    description: 'Descrição do objeto',
    example: 'Garrafa azul de 500 ml',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  descricao: string;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  categoriaId: string;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  localId: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  @Type(() => Date)
  @IsDate()
  dataEncontrado: Date;
}