/**
 * Tipos de transporte (DTOs) usados entre as camadas do backend.
 * Mantêm o contrato independente do modelo gerado pelo Prisma.
 */
export interface CreateCapturedDTO {
  pokemonId: number;
  name: string;
  image: string;
  type: string;
  nickname: string;
  level: number;
  notes?: string | null;
}

export type UpdateCapturedDTO = Partial<
  Pick<CreateCapturedDTO, 'nickname' | 'level' | 'notes'>
>;
