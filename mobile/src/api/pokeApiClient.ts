import axios from 'axios';
import { config } from '@/constants/config';

/**
 * Cliente Axios dedicado à PokeAPI pública (somente leitura).
 */
export const pokeApiClient = axios.create({
  baseURL: config.pokeApiUrl,
  timeout: 15000,
});
