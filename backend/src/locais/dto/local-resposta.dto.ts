import { ApiProperty } from '@nestjs/swagger';

export class LocalRespostaDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ description: 'Nome do local', })
  nome: string;

  @ApiProperty({
    type: 'string',
    nullable: true,
    example: 'Biblioteca do campus',
  })
  descricao: string | null;
}