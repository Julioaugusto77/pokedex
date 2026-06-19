/**
 * Tipos do recurso de Pokémon capturados (backend próprio).
 */
export interface CapturedPokemon {
  id: string;
  pokemonId: number;
  name: string;
  image: string;
  type: string;
  nickname: string;
  level: number;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCapturedPayload {
  pokemonId: number;
  name: string;
  image: string;
  type: string;
  nickname: string;
  level: number;
  notes?: string | null;
}

export interface UpdateCapturedPayload {
  nickname?: string;
  level?: number;
  notes?: string | null;
}
