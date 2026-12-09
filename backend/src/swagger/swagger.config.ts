import { DocumentBuilder } from '@nestjs/swagger';

export function criarConfiguracaoSwagger() {
  return new DocumentBuilder()
    .setTitle('Sistema de Achados e Perdidos')
    .setDescription(
      'Documenta\u00e7\u00e3o da API do Sistema de Achados e Perdidos.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
}
