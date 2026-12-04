import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import type { Historico } from './historico.interface.js';
import { HistoricoRepository } from './historico.repository.js';

@Injectable()
export class HistoricoService {
  constructor(
    private readonly historicoRepository: HistoricoRepository,
  ) {}

  async listar(): Promise<Historico[]> {
    return this.historicoRepository.listar();
  }

  async buscarPorId(id: string): Promise<Historico> {
    const historico =
      await this.historicoRepository.buscarPorId(id);

    if (!historico) {
      throw new NotFoundException('Histórico não encontrado.');
    }

    return historico;
  }

  async adicionar(
    dados: Omit<Historico, 'id'>,
  ): Promise<Historico> {
    return this.historicoRepository.adicionar(dados);
  }

  async atualizar(
    id: string,
    dados: Partial<Omit<Historico, 'id'>>,
  ): Promise<Historico> {
    const historico =
      await this.historicoRepository.atualizar(id, dados);

    if (!historico) {
      throw new NotFoundException('Histórico não encontrado.');
    }

    return historico;
  }

  async remover(id: string): Promise<void> {
    const removido =
      await this.historicoRepository.remover(id);

    if (!removido) {
      throw new NotFoundException('Histórico não encontrado.');
    }
  }

  async existePorObjeto(objetoId: string): Promise<boolean> {
    return this.historicoRepository.existePorObjeto(objetoId);
  }
}