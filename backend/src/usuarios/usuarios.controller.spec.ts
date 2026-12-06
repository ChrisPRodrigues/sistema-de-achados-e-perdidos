import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ForbiddenException } from '@nestjs/common';

import { UsuariosController } from './usuarios.controller.js';
import type { UsuariosService } from './usuarios.service.js';
import type { UsuarioAutenticado } from '../auth/decorators/usuario-atual.decorator.js';

describe('UsuariosController - Controle de acesso', () => {
  let controller: UsuariosController;

  const aluno: UsuarioAutenticado = {
    sub: '11111111-1111-4111-8111-111111111111',
    tipo: 'aluno',
  };

  const docente: UsuarioAutenticado = {
    sub: '22222222-2222-4222-8222-222222222222',
    tipo: 'docente',
  };

  const outroUsuarioId =
    '33333333-3333-4333-8333-333333333333';

  const usuario = {
    id: aluno.sub,
    nome: 'Maria Silva',
    email: 'maria@example.com',
    tipo: 'aluno',
  };

  const service = {
    listar: vi.fn(),
    buscarPorId: vi.fn(),
    atualizar: vi.fn(),
    remover: vi.fn(),
  };

  beforeEach(() => {
    vi.resetAllMocks();

    controller = new UsuariosController(
      service as unknown as UsuariosService,
    );
  });

  describe('Consulta por ID', () => {
    it('deve permitir que o aluno consulte a própria conta', async () => {
      service.buscarPorId.mockResolvedValue(usuario);

      const resultado = await controller.buscarPorId(
        aluno.sub,
        aluno,
      );

      expect(resultado).toEqual(usuario);
      expect(service.buscarPorId).toHaveBeenCalledWith(aluno.sub);
    });

    it('deve impedir que o aluno consulte outra conta', async () => {
      await expect(
        controller.buscarPorId(outroUsuarioId, aluno),
      ).rejects.toBeInstanceOf(ForbiddenException);

      expect(service.buscarPorId).not.toHaveBeenCalled();
    });

    it('deve permitir que o docente consulte outro usuário', async () => {
      service.buscarPorId.mockResolvedValue(usuario);

      const resultado = await controller.buscarPorId(
        aluno.sub,
        docente,
      );

      expect(resultado).toEqual(usuario);
      expect(service.buscarPorId).toHaveBeenCalledWith(aluno.sub);
    });
  });

  describe('Atualização de usuários', () => {
    const dados = {
      nome: 'Maria Santos',
    };

    it('deve permitir que o aluno atualize a própria conta', async () => {
      service.atualizar.mockResolvedValue({
        ...usuario,
        ...dados,
      });

      const resultado = await controller.atualizar(
        aluno.sub,
        dados,
        aluno,
      );

      expect(resultado.nome).toBe(dados.nome);

      expect(service.atualizar).toHaveBeenCalledWith(
        aluno.sub,
        dados,
      );
    });

    it('deve impedir que o aluno atualize outra conta', async () => {
      await expect(
        controller.atualizar(outroUsuarioId, dados, aluno),
      ).rejects.toBeInstanceOf(ForbiddenException);

      expect(service.atualizar).not.toHaveBeenCalled();
    });

    it('deve impedir que o docente atualize outra conta', async () => {
      await expect(
        controller.atualizar(aluno.sub, dados, docente),
      ).rejects.toBeInstanceOf(ForbiddenException);

      expect(service.atualizar).not.toHaveBeenCalled();
    });
  });

  describe('Exclusão de usuários', () => {
    it('deve permitir que o aluno exclua a própria conta', async () => {
      service.remover.mockResolvedValue(undefined);

      await controller.remover(aluno.sub, aluno);

      expect(service.remover).toHaveBeenCalledWith(aluno.sub);
    });

    it('deve impedir que o aluno exclua outra conta', async () => {
      await expect(
        controller.remover(outroUsuarioId, aluno),
      ).rejects.toBeInstanceOf(ForbiddenException);

      expect(service.remover).not.toHaveBeenCalled();
    });

    it('deve impedir que o docente exclua outra conta', async () => {
      await expect(
        controller.remover(aluno.sub, docente),
      ).rejects.toBeInstanceOf(ForbiddenException);

      expect(service.remover).not.toHaveBeenCalled();
    });
  });
});