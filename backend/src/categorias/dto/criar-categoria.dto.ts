import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CriarCategoriaDto {
  @ApiProperty({
    description: 'Nome da categoria',
    example: 'Eletrônicos',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, {
    message: 'O nome não pode conter apenas espaços',
  })
  @MaxLength(100)
  nome: string;

  @ApiPropertyOptional({
    description: 'Descrição da categoria',
    example: 'Celulares, carregadores e acessórios',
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