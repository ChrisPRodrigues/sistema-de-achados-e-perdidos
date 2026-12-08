import { DocumentBuilder } from '@nestjs/swagger';

export function criarConfiguracaoSwagger() {
  return new DocumentBuilder()
    .setTitle('API de achados e perdidos')
    .setDescription(
      'Documentação da API do Sistema de Achados e Perdidos',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
}