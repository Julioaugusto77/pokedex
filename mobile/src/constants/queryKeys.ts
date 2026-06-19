/**
 * Chaves centralizadas do React Query.
 * Evita strings mágicas espalhadas e facilita invalidações.
 */
export const queryKeys = {
  pokemonList: ['pokemon', 'list'] as const,
  pokemonDetail: (id: string | number) => ['pokemon', 'detail', String(id)] as const,
  captured: ['captured'] as const,
  capturedDetail: (id: string) => ['captured', id] as const,
};
