import 'reflect-metadata';

import { describe, expect, it } from 'vitest';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { AtualizarComprovanteDto } from './atualizar-comprovante.dto.js';

describe('AtualizarComprovanteDto', () => {
  it('deve aceitar uma atualização parcial', async () => {
    const dto = plainToInstance(AtualizarComprovanteDto, {
      descricao: 'Comprovante atualizado',
    });

    const erros = await validate(dto);

    expect(erros).toHaveLength(0);
  });

  it('deve rejeitar dados inválidos', async () => {
    const dto = plainToInstance(AtualizarComprovanteDto, {
      objetoId: -1,
      descricao: '',
      dataRegistro: 'data-invalida',
    });

    const erros = await validate(dto);

    expect(erros.map((erro) => erro.property)).toEqual(
      expect.arrayContaining([
        'objetoId',
        'descricao',
        'dataRegistro',
      ]),
    );
  });

  it('deve rejeitar a alteração do ID', async () => {
    const dto = plainToInstance(AtualizarComprovanteDto, {
      id: 99,
      descricao: 'Atualização válida',
    });

    const erros = await validate(dto, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    expect(
      erros.some((erro) => erro.property === 'id'),
    ).toBe(true);
  });

  it('deve rejeitar objetoId nulo', async () => {
    const dto = plainToInstance(AtualizarComprovanteDto, {
      objetoId: null,
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'objetoId'),
    ).toBe(true);
  });

  it('deve rejeitar descrição nula', async () => {
    const dto = plainToInstance(AtualizarComprovanteDto, {
      descricao: null,
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'descricao'),
    ).toBe(true);
  });

  it('deve rejeitar dataRegistro nula', async () => {
    const dto = plainToInstance(AtualizarComprovanteDto, {
      dataRegistro: null,
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'dataRegistro'),
    ).toBe(true);
  });

  it('deve permitir campos omitidos', async () => {
    const dto = plainToInstance(
      AtualizarComprovanteDto,
      {},
    );

    const erros = await validate(dto);

    expect(erros).toHaveLength(0);
  });

  it('deve rejeitar descrição contendo apenas espaços', async () => {
    const dto = plainToInstance(AtualizarComprovanteDto, {
      descricao: '   ',
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'descricao'),
    ).toBe(true);
  });

  it('deve aceitar todos os campos válidos', async () => {
    const dto = plainToInstance(AtualizarComprovanteDto, {
      objetoId: '550e8400-e29b-41d4-a716-446655440000',
      descricao: 'Comprovante atualizado',
      dataRegistro: '2026-12-04T12:00:00.000Z',
    });

    const erros = await validate(dto);

    expect(erros).toHaveLength(0);
    expect(dto.dataRegistro).toBeInstanceOf(Date);
  });
});