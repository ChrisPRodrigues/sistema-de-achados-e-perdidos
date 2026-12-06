import { Type } from 'class-transformer';
import {
  IsDate,
  IsNotEmpty,
  IsString,
  IsUUID,
  Matches,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CriarComprovanteDto {
  @ApiProperty({
    description: 'Identificador do objeto vinculado',
    format: 'uuid',
    example: '11111111-1111-4111-8111-111111111111',
  })
  @IsUUID()
  objetoId: string;

  @ApiProperty({
    description: 'Descrição do comprovante',
    example: 'Comprovante de entrega do objeto ao proprietário',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  descricao: string;

  @ApiProperty({
    description: 'Data de registro do comprovante',
    type: String,
    format: 'date-time',
    example: '2026-12-05T14:00:00Z',
  })
  @Type(() => Date)
  @IsDate()
  dataRegistro: Date;
}