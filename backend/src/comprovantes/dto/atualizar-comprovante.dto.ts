import {
  IsUUID,
  IsString,
  IsNotEmpty,
  IsDate,
  Matches,
  ValidateIf,
} from 'class-validator';

import { Type } from 'class-transformer';

export class AtualizarComprovanteDto {
  @ValidateIf((_, valor) => valor !== undefined)
  @IsUUID()
  objetoId?: string;

  @ValidateIf((_, valor) => valor !== undefined)
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  descricao?: string;

  @ValidateIf((_, valor) => valor !== undefined)
  @Type(() => Date)
  @IsDate()
  dataRegistro?: Date;
}