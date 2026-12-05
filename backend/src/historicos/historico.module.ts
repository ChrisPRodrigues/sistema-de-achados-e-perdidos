import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module.js';

import { HistoricoController } from './historico.controller.js';
import { HistoricoRepository } from './historico.repository.js';
import { HistoricoService } from './historico.service.js';
import { HistoricoEntity } from './entities/historico.entity.js';
import { ObjetoEntity } from '../objetos/entities/objeto.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      HistoricoEntity,
      ObjetoEntity,
    ]),
    AuthModule,
  ],
  controllers: [HistoricoController],
  providers: [
    HistoricoService,
    HistoricoRepository,
  ],
  exports: [HistoricoService],
})
export class HistoricoModule {}