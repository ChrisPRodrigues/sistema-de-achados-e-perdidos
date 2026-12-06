import { ApiProperty } from '@nestjs/swagger';

export class UsuarioRespostaDto {
  @ApiProperty({
    description: 'Identificador do usuário',
    format: 'uuid',
  })
  id: string;

  @ApiProperty({
    description: 'Nome do usuário',
    example: 'Maria Silva',
  })
  nome: string;

  @ApiProperty({
    description: 'E-mail do usuário',
    example: 'usuario@example.com',
    format: 'email',
  })
  email: string;

  @ApiProperty({
    description: 'Perfil do usuário',
    enum: ['aluno', 'docente'],
    example: 'aluno',
  })
  tipo: 'aluno' | 'docente';
}