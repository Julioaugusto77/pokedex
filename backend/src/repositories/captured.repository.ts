import { CapturedPokemon } from '@prisma/client';
import { prisma } from '@/prisma/client';
import { CreateCapturedDTO, UpdateCapturedDTO } from '@/types/captured';

/**
 * Camada de acesso a dados (Repository).
 * Única responsável por falar diretamente com o Prisma/banco.
 * Não contém regras de negócio.
 */
export const capturedRepository = {
  findAll(): Promise<CapturedPokemon[]> {
    return prisma.capturedPokemon.findMany({
      orderBy: { createdAt: 'desc' },
    });
  },

  findById(id: string): Promise<CapturedPokemon | null> {
    return prisma.capturedPokemon.findUnique({ where: { id } });
  },

  create(data: CreateCapturedDTO): Promise<CapturedPokemon> {
    return prisma.capturedPokemon.create({ data });
  },

  update(id: string, data: UpdateCapturedDTO): Promise<CapturedPokemon> {
    return prisma.capturedPokemon.update({ where: { id }, data });
  },

  delete(id: string): Promise<CapturedPokemon> {
    return prisma.capturedPokemon.delete({ where: { id } });
  },

  count(): Promise<number> {
    return prisma.capturedPokemon.count();
  },
};
