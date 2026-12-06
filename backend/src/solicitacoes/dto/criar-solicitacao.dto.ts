import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CriarSolicitacaoDto {
  @ApiProperty({
    description: 'Identificador do objeto solicitado',
    format: 'uuid',
    example: '11111111-1111-4111-8111-111111111111',
  })
  @IsUUID()
  objetoId: string;
}