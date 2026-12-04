import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import type { Comprovante } from './comprovante.interface.js';
import { ComprovanteEntity } from './entities/comprovante.entity.js';
import { ObjetoEntity } from '../objetos/entities/objeto.entity.js';

@Injectable()
export class ComprovanteRepository {
  constructor(
    @InjectRepository(ComprovanteEntity)
    private readonly comprovantes: Repository<ComprovanteEntity>,

    @InjectRepository(ObjetoEntity)
    private readonly objetos: Repository<ObjetoEntity>,
  ) {}

  private converter(entidade: ComprovanteEntity): Comprovante {
    return {
      id: entidade.id,
      objetoId: entidade.objeto.id,
      descricao: entidade.descricao,
      dataRegistro: entidade.dataRegistro,
    };
  }

  private async buscarObjeto(id: string): Promise<ObjetoEntity> {
    const objeto = await this.objetos.findOneBy({ id });

    if (!objeto) {
      throw new NotFoundException('Objeto não encontrado.');
    }

    return objeto;
  }

  async listar(): Promise<Comprovante[]> {
    const registros = await this.comprovantes.find({
      relations: {
        objeto: true,
      },
      order: {
        dataRegistro: 'DESC',
      },
    });

    return registros.map((registro) => this.converter(registro));
  }

  async buscarPorId(id: string): Promise<Comprovante | undefined> {
    const registro = await this.comprovantes.findOne({
      where: { id },
      relations: {
        objeto: true,
      },
    });

    return registro ? this.converter(registro) : undefined;
  }

  async adicionar(
    dados: Omit<Comprovante, 'id'>,
  ): Promise<Comprovante> {
    const objeto = await this.buscarObjeto(dados.objetoId);

    const comprovante = this.comprovantes.create({
      objeto,
      descricao: dados.descricao,
      dataRegistro: dados.dataRegistro,
    });

    const salvo = await this.comprovantes.save(comprovante);

    return this.converter(salvo);
  }

  async atualizar(
    id: string,
    dados: Partial<Omit<Comprovante, 'id'>>,
  ): Promise<Comprovante | undefined> {
    const comprovante = await this.comprovantes.findOne({
      where: { id },
      relations: {
        objeto: true,
      },
    });

    if (!comprovante) {
      return undefined;
    }

    if (dados.objetoId !== undefined) {
      comprovante.objeto = await this.buscarObjeto(dados.objetoId);
    }

    if (dados.descricao !== undefined) {
      comprovante.descricao = dados.descricao;
    }

    if (dados.dataRegistro !== undefined) {
      comprovante.dataRegistro = dados.dataRegistro;
    }

    const atualizado = await this.comprovantes.save(comprovante);

    return this.converter(atualizado);
  }

  async remover(id: string): Promise<boolean> {
    const resultado = await this.comprovantes.delete(id);

    return (resultado.affected ?? 0) > 0;
  }

  async existePorObjeto(objetoId: string): Promise<boolean> {
    return this.comprovantes.exists({
      where: {
        objeto: {
          id: objetoId,
        },
      },
    });
  }
}