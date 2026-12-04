import 'reflect-metadata';

import { describe, expect, it } from 'vitest';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CriarHistoricoDto } from './criar-historico.dto.js';

describe('CriarHistoricoDto', () => {
  const dadosValidos = {
    objetoId: '550e8400-e29b-41d4-a716-446655440000',
    acao: 'Objeto cadastrado',
    data: '2026-12-04T12:00:00.000Z',
    observacao: 'Registro de teste',
  };

  it('deve aceitar dados válidos', async () => {
    const dto = plainToInstance(
      CriarHistoricoDto,
      dadosValidos,
    );

    const erros = await validate(dto);

    expect(erros).toHaveLength(0);
    expect(dto.data).toBeInstanceOf(Date);
  });

  it('deve aceitar cadastro sem observação', async () => {
    const dto = plainToInstance(CriarHistoricoDto, {
      objetoId: dadosValidos.objetoId,
      acao: dadosValidos.acao,
      data: dadosValidos.data,
    });

    expect(await validate(dto)).toHaveLength(0);
  });

  it('deve rejeitar objetoId inválido', async () => {
    const dto = plainToInstance(CriarHistoricoDto, {
      ...dadosValidos,
      objetoId: 'id-invalido',
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'objetoId'),
    ).toBe(true);
  });

  it('deve rejeitar ação vazia', async () => {
    const dto = plainToInstance(CriarHistoricoDto, {
      ...dadosValidos,
      acao: '',
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'acao'),
    ).toBe(true);
  });

  it('deve rejeitar ação contendo apenas espaços', async () => {
    const dto = plainToInstance(CriarHistoricoDto, {
      ...dadosValidos,
      acao: '   ',
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'acao'),
    ).toBe(true);
  });

  it('deve rejeitar data inválida', async () => {
    const dto = plainToInstance(CriarHistoricoDto, {
      ...dadosValidos,
      data: 'data-invalida',
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'data'),
    ).toBe(true);
  });

  it('deve rejeitar observação inválida', async () => {
    const dto = plainToInstance(CriarHistoricoDto, {
      ...dadosValidos,
      observacao: 123,
    });

    const erros = await validate(dto);

    expect(
      erros.some((erro) => erro.property === 'observacao'),
    ).toBe(true);
  });

  it('deve rejeitar ausência dos campos obrigatórios', async () => {
    const dto = plainToInstance(CriarHistoricoDto, {});

    const erros = await validate(dto);

    expect(erros.map((erro) => erro.property)).toEqual(
      expect.arrayContaining([
        'objetoId',
        'acao',
        'data',
      ]),
    );
  });
});