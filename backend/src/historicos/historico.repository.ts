import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import type { Historico } from './historico.interface.js';
import { HistoricoEntity } from './entities/historico.entity.js';
import { ObjetoEntity } from '../objetos/entities/objeto.entity.js';

@Injectable()
export class HistoricoRepository {
  constructor(
    @InjectRepository(HistoricoEntity)
    private readonly historicos: Repository<HistoricoEntity>,

    @InjectRepository(ObjetoEntity)
    private readonly objetos: Repository<ObjetoEntity>,
  ) {}

  private converter(entidade: HistoricoEntity): Historico {
    return {
      id: entidade.id,
      objetoId: entidade.objeto.id,
      acao: entidade.acao,
      data: entidade.data,
      observacao: entidade.observacao ?? undefined,
    };
  }

  private async buscarObjeto(id: string): Promise<ObjetoEntity> {
    const objeto = await this.objetos.findOneBy({ id });

    if (!objeto) {
      throw new NotFoundException('Objeto não encontrado.');
    }

    return objeto;
  }

  async listar(): Promise<Historico[]> {
    const registros = await this.historicos.find({
      relations: {
        objeto: true,
      },
      order: {
        data: 'DESC',
      },
    });

    return registros.map((registro) =>
      this.converter(registro),
    );
  }

  async buscarPorId(
    id: string,
  ): Promise<Historico | undefined> {
    const registro = await this.historicos.findOne({
      where: { id },
      relations: {
        objeto: true,
      },
    });

    return registro
      ? this.converter(registro)
      : undefined;
  }

  async adicionar(
    dados: Omit<Historico, 'id'>,
  ): Promise<Historico> {
    const objeto = await this.buscarObjeto(dados.objetoId);

    const historico = this.historicos.create({
      objeto,
      acao: dados.acao,
      data: dados.data,
      observacao: dados.observacao ?? null,
    });

    const salvo = await this.historicos.save(historico);

    return this.converter(salvo);
  }

  async atualizar(
    id: string,
    dados: Partial<Omit<Historico, 'id'>>,
  ): Promise<Historico | undefined> {
    const historico = await this.historicos.findOne({
      where: { id },
      relations: {
        objeto: true,
      },
    });

    if (!historico) {
      return undefined;
    }

    if (dados.objetoId !== undefined) {
      historico.objeto = await this.buscarObjeto(dados.objetoId);
    }

    if (dados.acao !== undefined) {
      historico.acao = dados.acao;
    }

    if (dados.data !== undefined) {
      historico.data = dados.data;
    }

    if (dados.observacao !== undefined) {
      historico.observacao = dados.observacao;
    }

    const atualizado = await this.historicos.save(historico);

    return this.converter(atualizado);
  }

  async remover(id: string): Promise<boolean> {
    const resultado = await this.historicos.delete(id);

    return (resultado.affected ?? 0) > 0;
  }

  async existePorObjeto(objetoId: string): Promise<boolean> {
    return this.historicos.exists({
      where: {
        objeto: {
          id: objetoId,
        },
      },
    });
  }
}