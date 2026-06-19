import { useCallback, useEffect, useState } from 'react';
import { STORAGE_KEYS, storageService } from '@/services/storageService';

/**
 * Favoritos persistidos localmente via AsyncStorage.
 * Guarda apenas os ids dos pokémon marcados como favoritos.
 */
export const useFavorites = () => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    storageService.get<number[]>(STORAGE_KEYS.favorites, []).then((stored) => {
      setFavorites(stored);
      setLoaded(true);
    });
  }, []);

  const persist = useCallback((next: number[]) => {
    setFavorites(next);
    void storageService.set(STORAGE_KEYS.favorites, next);
  }, []);

  const isFavorite = useCallback((id: number) => favorites.includes(id), [favorites]);

  const toggleFavorite = useCallback(
    (id: number) => {
      const next = favorites.includes(id)
        ? favorites.filter((fav) => fav !== id)
        : [...favorites, id];
      persist(next);
    },
    [favorites, persist],
  );

  return { favorites, isFavorite, toggleFavorite, loaded, count: favorites.length };
};
