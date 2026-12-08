import { Controller, Get } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';

import { AppService } from './app.service.js';

@ApiTags('Sistema')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiOperation({
    summary: 'Consultar rota inicial da API',
    description: 'Retorna uma mensagem simples da aplicação.',
  })
  @ApiResponse({
    status: 200,
    description: 'Resposta da aplicação',
    schema: {
      type: 'string',
      example: 'Hello World!',
    },
  })
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @ApiOperation({
    summary: 'Verificar estado da API',
    description: 'Informa se a aplicação está em funcionamento.',
  })
  @ApiResponse({
    status: 200,
    description: 'API em funcionamento',
    schema: {
      example: {
        status: 'ok',
        message: 'API em funcionamento',
      },
    },
  })
  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      message: 'API em funcionamento',
    };
  }
}