import 'reflect-metadata';

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';

import { ComprovanteRepository } from './comprovante.repository.js';

describe('ComprovanteRepository', () => {
  let repository: ComprovanteRepository;

  const comprovantes = {
    find: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
    delete: vi.fn(),
    exists: vi.fn(),
  };

  const objetos = {
    findOneBy: vi.fn(),
  };

  const objeto = {
    id: '20000000-0000-4000-8000-000000000001',
  };

  const dataRegistro = new Date('2026-12-04T12:00:00Z');

  const entidade = {
    id: '50000000-0000-4000-8000-000000000001',
    objeto,
    descricao: 'Comprovante de teste',
    dataRegistro,
  };

  const dados = {
    objetoId: objeto.id,
    descricao: entidade.descricao,
    dataRegistro,
  };

  beforeEach(() => {
    vi.resetAllMocks();

    repository = new ComprovanteRepository(
      comprovantes as any,
      objetos as any,
    );

    objetos.findOneBy.mockResolvedValue(objeto);

    comprovantes.find.mockResolvedValue([entidade]);

    comprovantes.findOne.mockResolvedValue({
      ...entidade,
    });

    comprovantes.create.mockReturnValue({
      ...entidade,
    });

    comprovantes.save.mockImplementation(
      async (registro) => registro,
    );

    comprovantes.delete.mockResolvedValue({
      affected: 1,
    });

    comprovantes.exists.mockResolvedValue(true);
  });

  it('deve listar comprovantes', async () => {
    const resultado = await repository.listar();

    expect(resultado).toEqual([
      {
        id: entidade.id,
        ...dados,
      },
    ]);

    expect(comprovantes.find).toHaveBeenCalledWith({
      relations: { objeto: true },
      order: { dataRegistro: 'DESC' },
    });
  });

  it('deve buscar comprovante pelo ID', async () => {
    const resultado = await repository.buscarPorId(
      entidade.id,
    );

    expect(resultado?.id).toBe(entidade.id);
    expect(resultado?.objetoId).toBe(objeto.id);
  });

  it('deve retornar undefined para comprovante inexistente', async () => {
    comprovantes.findOne.mockResolvedValue(null);

    expect(
      await repository.buscarPorId('inexistente'),
    ).toBeUndefined();
  });

  it('deve cadastrar comprovante', async () => {
    const resultado = await repository.adicionar(dados);

    expect(objetos.findOneBy).toHaveBeenCalledWith({
      id: objeto.id,
    });

    expect(comprovantes.create).toHaveBeenCalledWith({
      objeto,
      descricao: dados.descricao,
      dataRegistro,
    });

    expect(comprovantes.save).toHaveBeenCalled();

    expect(resultado.objetoId).toBe(objeto.id);
  });

  it('deve rejeitar cadastro com objeto inexistente', async () => {
    objetos.findOneBy.mockResolvedValue(null);

    await expect(
      repository.adicionar(dados),
    ).rejects.toThrow(NotFoundException);

    expect(comprovantes.save).not.toHaveBeenCalled();
  });

  it('deve atualizar comprovante', async () => {
    const resultado = await repository.atualizar(
      entidade.id,
      {
        descricao: 'Descrição atualizada',
      },
    );

    expect(resultado?.descricao).toBe(
      'Descrição atualizada',
    );

    expect(comprovantes.save).toHaveBeenCalled();
  });

  it('deve retornar undefined ao atualizar registro inexistente', async () => {
    comprovantes.findOne.mockResolvedValue(null);

    const resultado = await repository.atualizar(
      'inexistente',
      {
        descricao: 'Nova descrição',
      },
    );

    expect(resultado).toBeUndefined();
    expect(comprovantes.save).not.toHaveBeenCalled();
  });

  it('deve remover comprovante existente', async () => {
    expect(
      await repository.remover(entidade.id),
    ).toBe(true);

    expect(comprovantes.delete).toHaveBeenCalledWith(
      entidade.id,
    );
  });

  it('deve retornar false ao remover registro inexistente', async () => {
    comprovantes.delete.mockResolvedValue({
      affected: 0,
    });

    expect(
      await repository.remover('inexistente'),
    ).toBe(false);
  });

  it('deve verificar comprovantes associados ao objeto', async () => {
    expect(
      await repository.existePorObjeto(objeto.id),
    ).toBe(true);

    expect(comprovantes.exists).toHaveBeenCalledWith({
      where: {
        objeto: {
          id: objeto.id,
        },
      },
    });
  });
});