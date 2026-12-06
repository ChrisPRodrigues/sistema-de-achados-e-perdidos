import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

import { ApiPropertyOptional } from '@nestjs/swagger';

export class AtualizarLocalDto {
  @ApiPropertyOptional({
    description: 'Novo nome do local',
    example: 'Laboratório de 07',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, {
    message: 'O nome não pode conter apenas espaços',
  })
  @MaxLength(150)
  nome?: string;

  @ApiPropertyOptional({
    description: 'Descrição do local',
    example: 'Biblioteca do campus, primeiro andar',
    maxLength: 500,
  })
  @IsOptional()
  @IsString()
  @Matches(/\S/, {
    message: 'A descrição não pode conter apenas espaços',
  })
  @MaxLength(500)
  descricao?: string;
}