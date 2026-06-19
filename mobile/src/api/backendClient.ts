import axios from 'axios';
import { config } from '@/constants/config';

/**
 * Cliente Axios do backend próprio (CRUD de capturados).
 * Um interceptor normaliza as mensagens de erro vindas da API.
 */
export const backendClient = axios.create({
  baseURL: config.apiUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    // Pula a página de aviso do ngrok grátis (inofensivo em outros hosts).
    'ngrok-skip-browser-warning': 'true',
  },
});

backendClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Erro de rede (sem resposta): backend offline ou host inacessível.
    if (!error?.response) {
      return Promise.reject(
        new Error(
          `Não foi possível conectar ao backend em ${config.apiUrl}. ` +
            'Verifique se o servidor está rodando e se o celular está na mesma rede.',
        ),
      );
    }

    const message =
      error.response.data?.message ?? error.message ?? 'Erro ao comunicar com o servidor.';
    return Promise.reject(new Error(message));
  },
);
