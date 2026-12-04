import 'reflect-metadata';

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';

import { ComprovanteService } from './comprovante.service.js';

describe('ComprovanteService', () => {
  let service: ComprovanteService;

  const repository = {
    listar: vi.fn(),
    buscarPorId: vi.fn(),
    adicionar: vi.fn(),
    atualizar: vi.fn(),
    remover: vi.fn(),
    existePorObjeto: vi.fn(),
  };

  const comprovante = {
    id: '50000000-0000-4000-8000-000000000001',
    objetoId: '20000000-0000-4000-8000-000000000001',
    descricao: 'Comprovante de teste',
    dataRegistro: new Date('2026-12-04T12:00:00Z'),
  };

  const dados = {
    objetoId: comprovante.objetoId,
    descricao: comprovante.descricao,
    dataRegistro: comprovante.dataRegistro,
  };

  beforeEach(() => {
    vi.resetAllMocks();

    service = new ComprovanteService(repository as any);

    repository.listar.mockResolvedValue([comprovante]);
    repository.buscarPorId.mockResolvedValue(comprovante);
    repository.adicionar.mockResolvedValue(comprovante);
    repository.atualizar.mockResolvedValue(comprovante);
    repository.remover.mockResolvedValue(true);
    repository.existePorObjeto.mockResolvedValue(true);
  });

  it('deve listar comprovantes', async () => {
    expect(await service.listar()).toEqual([comprovante]);

    expect(repository.listar).toHaveBeenCalled();
  });

  it('deve buscar comprovante pelo ID', async () => {
    expect(
      await service.buscarPorId(comprovante.id),
    ).toEqual(comprovante);

    expect(repository.buscarPorId).toHaveBeenCalledWith(
      comprovante.id,
    );
  });

  it('deve rejeitar busca de comprovante inexistente', async () => {
    repository.buscarPorId.mockResolvedValue(undefined);

    await expect(
      service.buscarPorId('inexistente'),
    ).rejects.toThrow(NotFoundException);
  });

  it('deve cadastrar comprovante', async () => {
    expect(
      await service.adicionar(dados),
    ).toEqual(comprovante);

    expect(repository.adicionar).toHaveBeenCalledWith(dados);
  });

  it('deve atualizar comprovante', async () => {
    const alteracoes = {
      descricao: 'Comprovante atualizado',
    };

    const atualizado = {
      ...comprovante,
      ...alteracoes,
    };

    repository.atualizar.mockResolvedValue(atualizado);

    expect(
      await service.atualizar(
        comprovante.id,
        alteracoes,
      ),
    ).toEqual(atualizado);

    expect(repository.atualizar).toHaveBeenCalledWith(
      comprovante.id,
      alteracoes,
    );
  });

  it('deve rejeitar atualização de comprovante inexistente', async () => {
    repository.atualizar.mockResolvedValue(undefined);

    await expect(
      service.atualizar('inexistente', {
        descricao: 'Nova descrição',
      }),
    ).rejects.toThrow(NotFoundException);
  });

  it('deve remover comprovante existente', async () => {
    await expect(
      service.remover(comprovante.id),
    ).resolves.toBeUndefined();

    expect(repository.remover).toHaveBeenCalledWith(
      comprovante.id,
    );
  });

  it('deve rejeitar exclusão de comprovante inexistente', async () => {
    repository.remover.mockResolvedValue(false);

    await expect(
      service.remover('inexistente'),
    ).rejects.toThrow(NotFoundException);
  });

  it('deve identificar comprovantes associados ao objeto', async () => {
    expect(
      await service.existePorObjeto(comprovante.objetoId),
    ).toBe(true);

    expect(repository.existePorObjeto).toHaveBeenCalledWith(
      comprovante.objetoId,
    );
  });

  it('deve identificar objeto sem comprovantes associados', async () => {
    repository.existePorObjeto.mockResolvedValue(false);

    expect(
      await service.existePorObjeto(comprovante.objetoId),
    ).toBe(false);
  });
});