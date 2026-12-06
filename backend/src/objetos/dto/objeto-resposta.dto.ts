import { ApiProperty } from '@nestjs/swagger';

export class ObjetoRespostaDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Garrafa de água' })
  nome: string;

  @ApiProperty({ example: 'Garrafa azul de 500 ml' })
  descricao: string;

  @ApiProperty({ format: 'uuid' })
  categoriaId: string;

  @ApiProperty({ format: 'uuid' })
  localId: string;

  @ApiProperty({ format: 'uuid' })
  usuarioId: string;

  @ApiProperty({
    type: 'object',
    properties: {
      id: { type: 'string', format: 'uuid' },
      nome: { type: 'string' },
      descricao: { type: 'string', nullable: true },
    },
    required: ['id', 'nome', 'descricao'],
  })
  categoria: {
    id: string;
    nome: string;
    descricao: string | null;
  };

  @ApiProperty({
    type: 'object',
    properties: {
      id: { type: 'string', format: 'uuid' },
      nome: { type: 'string' },
      descricao: { type: 'string', nullable: true },
    },
    required: ['id', 'nome', 'descricao'],
  })
  local: {
    id: string;
    nome: string;
    descricao: string | null;
  };

  @ApiProperty({
    type: 'object',
    properties: {
      id: { type: 'string', format: 'uuid' },
      nome: { type: 'string' },
      email: { type: 'string', format: 'email' },
      tipo: { type: 'string' },
    },
    required: ['id', 'nome', 'email', 'tipo'],
  })
  usuario: {
    id: string;
    nome: string;
    email: string;
    tipo: string;
  };

  @ApiProperty({
    type: String,
    format: 'date-time',
  })
  dataEncontrado: Date;

  @ApiProperty({
    enum: ['encontrado', 'devolvido'],
  })
  status: 'encontrado' | 'devolvido';
}