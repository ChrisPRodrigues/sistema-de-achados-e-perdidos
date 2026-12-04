import 'reflect-metadata';

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';

import { HistoricoRepository } from './historico.repository.js';

describe('HistoricoRepository', () => {
  let repository: HistoricoRepository;

  const historicos = {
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

  const data = new Date('2026-12-04T12:00:00Z');

  const entidade = {
    id: '60000000-0000-4000-8000-000000000001',
    objeto,
    acao: 'Objeto cadastrado',
    data,
    observacao: 'Histórico de teste',
  };

  const dados = {
    objetoId: objeto.id,
    acao: entidade.acao,
    data,
    observacao: entidade.observacao,
  };

  beforeEach(() => {
    vi.resetAllMocks();

    repository = new HistoricoRepository(
      historicos as any,
      objetos as any,
    );

    objetos.findOneBy.mockResolvedValue(objeto);

    historicos.find.mockResolvedValue([entidade]);

    historicos.findOne.mockResolvedValue({
      ...entidade,
    });

    historicos.create.mockImplementation(
      (registro) => ({
        id: entidade.id,
        ...registro,
      }),
    );

    historicos.save.mockImplementation(
      async (registro) => registro,
    );

    historicos.delete.mockResolvedValue({
      affected: 1,
    });

    historicos.exists.mockResolvedValue(true);
  });

  it('deve listar históricos', async () => {
    const resultado = await repository.listar();

    expect(resultado).toEqual([
      {
        id: entidade.id,
        ...dados,
      },
    ]);

    expect(historicos.find).toHaveBeenCalledWith({
      relations: { objeto: true },
      order: { data: 'DESC' },
    });
  });

  it('deve buscar histórico pelo ID', async () => {
    const resultado = await repository.buscarPorId(
      entidade.id,
    );

    expect(resultado?.id).toBe(entidade.id);
    expect(resultado?.objetoId).toBe(objeto.id);
  });

  it('deve retornar undefined para histórico inexistente', async () => {
    historicos.findOne.mockResolvedValue(null);

    expect(
      await repository.buscarPorId('inexistente'),
    ).toBeUndefined();
  });

  it('deve cadastrar histórico', async () => {
    const resultado = await repository.adicionar(dados);

    expect(objetos.findOneBy).toHaveBeenCalledWith({
      id: objeto.id,
    });

    expect(historicos.create).toHaveBeenCalledWith({
      objeto,
      acao: dados.acao,
      data,
      observacao: dados.observacao,
    });

    expect(historicos.save).toHaveBeenCalled();

    expect(resultado.objetoId).toBe(objeto.id);
  });

  it('deve cadastrar histórico sem observação', async () => {
    const resultado = await repository.adicionar({
      objetoId: objeto.id,
      acao: 'Objeto cadastrado',
      data,
    });

    expect(historicos.create).toHaveBeenCalledWith({
      objeto,
      acao: 'Objeto cadastrado',
      data,
      observacao: null,
    });

    expect(resultado.observacao).toBeUndefined();
  });

  it('deve rejeitar cadastro com objeto inexistente', async () => {
    objetos.findOneBy.mockResolvedValue(null);

    await expect(
      repository.adicionar(dados),
    ).rejects.toThrow(NotFoundException);

    expect(historicos.save).not.toHaveBeenCalled();
  });

  it('deve atualizar histórico', async () => {
    const resultado = await repository.atualizar(
      entidade.id,
      {
        acao: 'Objeto atualizado',
        observacao: 'Nova observação',
      },
    );

    expect(resultado?.acao).toBe('Objeto atualizado');

    expect(resultado?.observacao).toBe(
      'Nova observação',
    );

    expect(historicos.save).toHaveBeenCalled();
  });

  it('deve retornar undefined ao atualizar registro inexistente', async () => {
    historicos.findOne.mockResolvedValue(null);

    const resultado = await repository.atualizar(
      'inexistente',
      {
        acao: 'Nova ação',
      },
    );

    expect(resultado).toBeUndefined();
    expect(historicos.save).not.toHaveBeenCalled();
  });

  it('deve remover histórico existente', async () => {
    expect(
      await repository.remover(entidade.id),
    ).toBe(true);

    expect(historicos.delete).toHaveBeenCalledWith(
      entidade.id,
    );
  });

  it('deve retornar false ao remover registro inexistente', async () => {
    historicos.delete.mockResolvedValue({
      affected: 0,
    });

    expect(
      await repository.remover('inexistente'),
    ).toBe(false);
  });

  it('deve verificar históricos associados ao objeto', async () => {
    expect(
      await repository.existePorObjeto(objeto.id),
    ).toBe(true);

    expect(historicos.exists).toHaveBeenCalledWith({
      where: {
        objeto: {
          id: objeto.id,
        },
      },
    });
  });
});