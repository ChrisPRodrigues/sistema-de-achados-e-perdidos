import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CadastroDto {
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
    description: 'Senha do usuário',
    format: 'password',
    minLength: 8,
    writeOnly: true,
  })
  @IsString()
  @MinLength(8)
  senha: string;
}