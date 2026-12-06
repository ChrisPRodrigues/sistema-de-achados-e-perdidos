import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CriarUsuarioDto {
  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'Maria Silva',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, {
    message: 'O nome não pode conter apenas espaços',
  })
  @MaxLength(150)
  nome: string;

  @ApiProperty({
    description: 'E-mail do usuário',
    example: 'usuario@example.com',
    format: 'email',
    maxLength: 255,
  })
  @IsEmail()
  @MaxLength(255)
  email: string;

  @ApiProperty({
    description: 'Perfil do usuário',
    enum: ['aluno', 'docente'],
    example: 'aluno',
  })
  @IsIn(['aluno', 'docente'])
  tipo: 'aluno' | 'docente';
}