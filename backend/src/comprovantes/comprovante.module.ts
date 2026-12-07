import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ComprovanteController } from './comprovante.controller.js';
import { ComprovanteRepository } from './comprovante.repository.js';
import { ComprovanteService } from './comprovante.service.js';
import { ComprovanteEntity } from './entities/comprovante.entity.js';
import { ObjetoEntity } from '../objetos/entities/objeto.entity.js';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      ComprovanteEntity,
      ObjetoEntity,
    ]),
  ],
  controllers: [ComprovanteController],
  providers: [
    ComprovanteService,
    ComprovanteRepository,
  ],
  exports: [ComprovanteService],
})
export class ComprovanteModule {}
