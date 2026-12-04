import 'reflect-metadata';

import { describe, expect, it } from 'vitest';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { AtualizarHistoricoDto } from './atualizar-historico.dto.js';

describe('AtualizarHistoricoDto', () => {
  it('deve aceitar atualização parcial', async () => {
    const dto = plainToInstance(AtualizarHistoricoDto, {
      acao: 'Objeto atualizado',
    });

    expect(await validate(dto)).toHaveLength(0);
  });

  it('deve aceitar campos omitidos', async () => {
    const dto = plainToInstance(
      AtualizarHistoricoDto,
      {},
    );

    expect(await validate(dto)).toHaveLength(0);
  });

  it('deve aceitar todos os campos válidos', async () => {
    const dto = plainToInstance(AtualizarHistoricoDto, {
      objetoId: '550e8400-e29b-41d4-a716-446655440000',
      acao: 'Objeto atualizado',
      data: '2026-12-04T12:00:00.000Z',
      observacao: 'Observação atualizada',
    });

    expect(await validate(dto)).toHaveLength(0);
    expect(dto.data).toBeInstanceOf(Date);
  });

  it('deve rejeitar objetoId inválido', async () => {
    const dto = plainToInstance(AtualizarHistoricoDto, {
      objetoId: 'id-invalido',
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'objetoId'),
    ).toBe(true);
  });

  it('deve rejeitar ação vazia', async () => {
    const dto = plainToInstance(AtualizarHistoricoDto, {
      acao: '',
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'acao'),
    ).toBe(true);
  });

  it('deve rejeitar data inválida', async () => {
    const dto = plainToInstance(AtualizarHistoricoDto, {
      data: 'data-invalida',
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'data'),
    ).toBe(true);
  });

  it('deve rejeitar valores nulos', async () => {
    const dto = plainToInstance(AtualizarHistoricoDto, {
      objetoId: null,
      acao: null,
      data: null,
      observacao: null,
    });

    const erros = await validate(dto);

    expect(erros.map((erro) => erro.property)).toEqual(
      expect.arrayContaining([
        'objetoId',
        'acao',
        'data',
        'observacao',
      ]),
    );
  });

  it('deve rejeitar alteração do ID', async () => {
    const dto = plainToInstance(AtualizarHistoricoDto, {
      id: '550e8400-e29b-41d4-a716-446655440000',
    });

    const erros = await validate(dto, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    expect(
      erros.some((erro) => erro.property === 'id'),
    ).toBe(true);
  });
});