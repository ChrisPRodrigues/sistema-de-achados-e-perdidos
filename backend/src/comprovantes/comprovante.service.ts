import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import type { Comprovante } from './comprovante.interface.js';
import { ComprovanteRepository } from './comprovante.repository.js';

@Injectable()
export class ComprovanteService {
  constructor(
    private readonly comprovanteRepository: ComprovanteRepository,
  ) {}

  async listar(): Promise<Comprovante[]> {
    return this.comprovanteRepository.listar();
  }

  async buscarPorId(id: string): Promise<Comprovante> {
    const comprovante =
      await this.comprovanteRepository.buscarPorId(id);

    if (!comprovante) {
      throw new NotFoundException('Comprovante não encontrado.');
    }

    return comprovante;
  }

  async adicionar(
    dados: Omit<Comprovante, 'id'>,
  ): Promise<Comprovante> {
    return this.comprovanteRepository.adicionar(dados);
  }

  async atualizar(
    id: string,
    dados: Partial<Omit<Comprovante, 'id'>>,
  ): Promise<Comprovante> {
    const comprovante =
      await this.comprovanteRepository.atualizar(id, dados);

    if (!comprovante) {
      throw new NotFoundException('Comprovante não encontrado.');
    }

    return comprovante;
  }

  async remover(id: string): Promise<void> {
    const removido =
      await this.comprovanteRepository.remover(id);

    if (!removido) {
      throw new NotFoundException('Comprovante não encontrado.');
    }
  }

  async existePorObjeto(objetoId: string): Promise<boolean> {
    return this.comprovanteRepository.existePorObjeto(objetoId);
  }
}