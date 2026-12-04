import 'reflect-metadata';

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';

import { HistoricoService } from './historico.service.js';

describe('HistoricoService', () => {
  let service: HistoricoService;

  const repository = {
    listar: vi.fn(),
    buscarPorId: vi.fn(),
    adicionar: vi.fn(),
    atualizar: vi.fn(),
    remover: vi.fn(),
    existePorObjeto: vi.fn(),
  };

  const historico = {
    id: '60000000-0000-4000-8000-000000000001',
    objetoId: '20000000-0000-4000-8000-000000000001',
    acao: 'Objeto cadastrado',
    data: new Date('2026-12-04T12:00:00Z'),
    observacao: 'Histórico de teste',
  };

  const dados = {
    objetoId: historico.objetoId,
    acao: historico.acao,
    data: historico.data,
    observacao: historico.observacao,
  };

  beforeEach(() => {
    vi.resetAllMocks();

    service = new HistoricoService(repository as any);

    repository.listar.mockResolvedValue([historico]);
    repository.buscarPorId.mockResolvedValue(historico);
    repository.adicionar.mockResolvedValue(historico);
    repository.atualizar.mockResolvedValue(historico);
    repository.remover.mockResolvedValue(true);
    repository.existePorObjeto.mockResolvedValue(true);
  });

  it('deve listar históricos', async () => {
    expect(await service.listar()).toEqual([historico]);

    expect(repository.listar).toHaveBeenCalled();
  });

  it('deve buscar histórico pelo ID', async () => {
    expect(
      await service.buscarPorId(historico.id),
    ).toEqual(historico);

    expect(repository.buscarPorId).toHaveBeenCalledWith(
      historico.id,
    );
  });

  it('deve rejeitar busca de histórico inexistente', async () => {
    repository.buscarPorId.mockResolvedValue(undefined);

    await expect(
      service.buscarPorId('inexistente'),
    ).rejects.toThrow(NotFoundException);
  });

  it('deve cadastrar histórico', async () => {
    expect(
      await service.adicionar(dados),
    ).toEqual(historico);

    expect(repository.adicionar).toHaveBeenCalledWith(dados);
  });

  it('deve cadastrar histórico sem observação', async () => {
    const dadosSemObservacao = {
      objetoId: historico.objetoId,
      acao: historico.acao,
      data: historico.data,
    };

    const resultado = {
      id: historico.id,
      ...dadosSemObservacao,
    };

    repository.adicionar.mockResolvedValue(resultado);

    expect(
      await service.adicionar(dadosSemObservacao),
    ).toEqual(resultado);

    expect(repository.adicionar).toHaveBeenCalledWith(
      dadosSemObservacao,
    );
  });

  it('deve atualizar histórico', async () => {
    const alteracoes = {
      acao: 'Objeto atualizado',
      observacao: 'Nova observação',
    };

    const atualizado = {
      ...historico,
      ...alteracoes,
    };

    repository.atualizar.mockResolvedValue(atualizado);

    expect(
      await service.atualizar(
        historico.id,
        alteracoes,
      ),
    ).toEqual(atualizado);

    expect(repository.atualizar).toHaveBeenCalledWith(
      historico.id,
      alteracoes,
    );
  });

  it('deve rejeitar atualização de histórico inexistente', async () => {
    repository.atualizar.mockResolvedValue(undefined);

    await expect(
      service.atualizar('inexistente', {
        acao: 'Nova ação',
      }),
    ).rejects.toThrow(NotFoundException);
  });

  it('deve remover histórico existente', async () => {
    await expect(
      service.remover(historico.id),
    ).resolves.toBeUndefined();

    expect(repository.remover).toHaveBeenCalledWith(
      historico.id,
    );
  });

  it('deve rejeitar exclusão de histórico inexistente', async () => {
    repository.remover.mockResolvedValue(false);

    await expect(
      service.remover('inexistente'),
    ).rejects.toThrow(NotFoundException);
  });

  it('deve identificar históricos associados ao objeto', async () => {
    expect(
      await service.existePorObjeto(historico.objetoId),
    ).toBe(true);

    expect(repository.existePorObjeto).toHaveBeenCalledWith(
      historico.objetoId,
    );
  });

  it('deve identificar objeto sem históricos associados', async () => {
    repository.existePorObjeto.mockResolvedValue(false);

    expect(
      await service.existePorObjeto(historico.objetoId),
    ).toBe(false);
  });
});