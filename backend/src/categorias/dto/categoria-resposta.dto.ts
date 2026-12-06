import { ApiProperty } from '@nestjs/swagger';

export class CategoriaRespostaDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Eletrônicos' })
  nome: string;

  @ApiProperty({
    type: String,
    nullable: true,
    example: 'Celulares e acessórios',
  })
  descricao: string | null;
}