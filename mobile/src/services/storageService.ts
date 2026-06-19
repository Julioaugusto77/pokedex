import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Wrapper tipado e seguro sobre o AsyncStorage.
 * Concentra a serialização JSON e o tratamento de erros de I/O.
 */
export const storageService = {
  async get<T>(key: string, fallback: T): Promise<T> {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Falha de persistência não deve quebrar a UI.
    }
  },
};

export const STORAGE_KEYS = {
  favorites: '@pokedex/favorites',
} as const;
