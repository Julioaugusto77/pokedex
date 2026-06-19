import Constants from 'expo-constants';
import { Platform } from 'react-native';

/** Porta e caminho onde o backend próprio responde. */
const BACKEND_PORT = 3333;
const API_PATH = '/api';

/**
 * Descobre o host do servidor de desenvolvimento (Metro) que o app já está
 * usando. Em um dispositivo físico ou emulador isso é o IP da sua máquina
 * na rede (ex.: "192.168.0.10:8081") — exatamente o que precisamos para
 * alcançar o backend, já que "localhost" apontaria para o próprio aparelho.
 */
const getDevHost = (): string | undefined => {
  const hostUri = Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost;

  return typeof hostUri === 'string' ? hostUri.split(':')[0] : undefined;
};

/**
 * Resolve a URL base do backend:
 * 1. Respeita EXPO_PUBLIC_API_URL quando aponta para um host real (produção/IP fixo).
 * 2. Na web, usa localhost (mesmo host do navegador).
 * 3. Em app nativo, deriva o IP da máquina de desenvolvimento via Metro.
 * 4. Como último recurso, cai em localhost.
 */
const resolveApiUrl = (): string => {
  const explicit = process.env.EXPO_PUBLIC_API_URL;
  const isLocalhost = (url?: string) => !!url && /localhost|127\.0\.0\.1/.test(url);

  if (explicit && !isLocalhost(explicit)) {
    return explicit;
  }

  if (Platform.OS === 'web') {
    return `http://localhost:${BACKEND_PORT}${API_PATH}`;
  }

  const host = getDevHost();
  if (host && host !== 'localhost') {
    return `http://${host}:${BACKEND_PORT}${API_PATH}`;
  }

  return explicit ?? `http://localhost:${BACKEND_PORT}${API_PATH}`;
};

/**
 * Configurações da aplicação. A URL da API se ajusta automaticamente ao
 * ambiente (dispositivo físico, emulador ou web).
 */
export const config = {
  /** URL base do backend próprio (CRUD de capturados). */
  apiUrl: resolveApiUrl(),
  /** URL base da PokeAPI pública. */
  pokeApiUrl: 'https://pokeapi.co/api/v2',
  /** Quantidade de pokémon carregados por página na Home. */
  pageSize: 30,
  /** Versão exibida na tela de Perfil. */
  appVersion: '1.0.0',
} as const;
