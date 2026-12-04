import {
  IsUUID,
  IsString,
  IsNotEmpty,
  IsDate,
  Matches,
  ValidateIf,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CriarHistoricoDto {
  @IsUUID()
  objetoId: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  acao: string;

  @Type(() => Date)
  @IsDate()
  data: Date;

  @ValidateIf((_, valor) => valor !== undefined)
  @IsString()
  observacao?: string;
}