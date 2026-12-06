import { ApiPropertyOptional } from '@nestjs/swagger';

import {
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class RegistrarDevolucaoDto {
  @ApiPropertyOptional({
    description: 'Observação sobre a devolução',
    example: 'Objeto entregue ao proprietário',
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  @Matches(/\S/, {
    message: 'A observação não pode conter apenas espaços',
  })
  @MaxLength(500)
  observacao?: string;
}