import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { RegistrarDevolucaoDto } from './registrar-devolucao.dto.js';

export class CriarDevolucaoDto extends RegistrarDevolucaoDto {
  @ApiProperty({
    description: 'Identificador do objeto a ser devolvido',
    format: 'uuid',
    example: '11111111-1111-4111-8111-111111111111',
  })
  @IsUUID()
  objetoId: string;
}