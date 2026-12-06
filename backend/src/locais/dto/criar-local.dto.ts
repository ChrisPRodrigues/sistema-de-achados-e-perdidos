import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CriarLocalDto {
  @ApiProperty({
    description: 'Nome do local',
    example: 'Sala de aula 02',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, {
    message: 'O nome não pode conter apenas espaços',
  })
  @MaxLength(150)
  nome: string;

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