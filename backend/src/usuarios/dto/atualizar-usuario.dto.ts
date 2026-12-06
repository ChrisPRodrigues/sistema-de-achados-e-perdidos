import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

import { ApiPropertyOptional } from '@nestjs/swagger';

export class AtualizarUsuarioDto {
  @ApiPropertyOptional({
    description: 'Novo nome do usuário',
    example: 'Maria Silva',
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
    description: 'Novo e-mail do usuário',
    example: 'usuario@example.com',
    format: 'email',
    maxLength: 255,
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;
}