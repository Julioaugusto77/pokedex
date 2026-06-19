import { capturedRepository } from '@/repositories/captured.repository';
import { CreateCapturedDTO, UpdateCapturedDTO } from '@/types/captured';
import { AppError } from '@/utils/AppError';

/**
 * Camada de regras de negócio (Service).
 * Orquestra as operações e garante invariantes (ex.: existência do
 * registro) antes de delegar a persistência ao repository.
 */
export const capturedService = {
  list() {
    return capturedRepository.findAll();
  },

  async getById(id: string) {
    const captured = await capturedRepository.findById(id);

    if (!captured) {
      throw new AppError('Pokémon capturado não encontrado', 404);
    }

    return captured;
  },

  create(data: CreateCapturedDTO) {
    return capturedRepository.create({
      ...data,
      notes: data.notes ?? null,
    });
  },

  async update(id: string, data: UpdateCapturedDTO) {
    // Garante 404 consistente antes de tentar atualizar.
    await capturedService.getById(id);
    return capturedRepository.update(id, data);
  },

  async remove(id: string) {
    await capturedService.getById(id);
    await capturedRepository.delete(id);
  },

  count() {
    return capturedRepository.count();
  },
};
