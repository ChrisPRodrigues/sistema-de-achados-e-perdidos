import {
  IsUUID,
  IsString,
  IsNotEmpty,
  IsDate,
  Matches,
  ValidateIf,
} from 'class-validator';

import { Type } from 'class-transformer';

export class AtualizarHistoricoDto {
  @ValidateIf((_, valor) => valor !== undefined)
  @IsUUID()
  objetoId?: string;

  @ValidateIf((_, valor) => valor !== undefined)
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  acao?: string;

  @ValidateIf((_, valor) => valor !== undefined)
  @Type(() => Date)
  @IsDate()
  data?: Date;

  @ValidateIf((_, valor) => valor !== undefined)
  @IsString()
  observacao?: string;
}