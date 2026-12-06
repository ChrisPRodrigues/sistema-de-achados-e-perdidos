import { ApiPropertyOptional } from '@nestjs/swagger';

import {
  IsOptional,
  IsString,
  IsNotEmpty,
  Matches,
  MaxLength,
} from 'class-validator';

export class AtualizarCategoriaDto {
  @ApiPropertyOptional({
    description: 'Novo nome da categoria',
    example: 'Materiais escolares',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, {
    message: 'O nome não pode conter apenas espaços',
  })
  @MaxLength(100)
  nome?: string;

  @ApiPropertyOptional({
    description: 'Nova descrição da categoria',
    example: 'Cadernos, livros e canetas',
    maxLength: 500,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  @Matches(/\S/, {
    message: 'A descrição não pode conter apenas espaços',
  })
  @MaxLength(500)
  descricao?: string;
}