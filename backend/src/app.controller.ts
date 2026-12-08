
import {
  Controller,
  Get,
  ServiceUnavailableException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

import { AppService } from './app.service.js';

@ApiTags('Sistema')
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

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
    summary: 'Verificar estado da API e conexão com o banco',
    description:
      'Verifica se a aplicação está em funcionamento e consegue acessar o banco de dados.',
  })
  @ApiResponse({
    status: 200,
    description: 'API em funcionamento e banco de dados conectado',
    schema: {
      example: {
        status: 'ok',
        message: 'API em funcionamento',
        database: 'connected',
      },
    },
  })
  @ApiResponse({
    status: 503,
    description: 'Banco de dados indisponível',
    schema: {
      example: {
        status: 'error',
        message: 'Banco de dados indisponível',
        database: 'disconnected',
      },
    },
  })
  @Get('health')
  async getHealth() {
    try {
      await this.dataSource.query('SELECT 1');

      return {
        status: 'ok',
        message: 'API em funcionamento',
        database: 'connected',
      };
    } catch {
      throw new ServiceUnavailableException({
        status: 'error',
        message: 'Banco de dados indisponível',
        database: 'disconnected',
      });
    }
  }
}
