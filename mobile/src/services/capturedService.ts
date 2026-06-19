import { backendClient } from '@/api/backendClient';
import {
  CapturedPokemon,
  CreateCapturedPayload,
  UpdateCapturedPayload,
} from '@/types/captured';

/** Envelope padrão de resposta do backend. */
interface ApiEnvelope<T> {
  status: string;
  data: T;
}

/**
 * Serviço do CRUD de capturados (backend próprio).
 * Toda comunicação com a API de persistência passa por aqui.
 */
export const capturedService = {
  async list(): Promise<CapturedPokemon[]> {
    const { data } = await backendClient.get<ApiEnvelope<CapturedPokemon[]>>('/captured');
    return data.data;
  },

  async getById(id: string): Promise<CapturedPokemon> {
    const { data } = await backendClient.get<ApiEnvelope<CapturedPokemon>>(`/captured/${id}`);
    return data.data;
  },

  async create(payload: CreateCapturedPayload): Promise<CapturedPokemon> {
    const { data } = await backendClient.post<ApiEnvelope<CapturedPokemon>>('/captured', payload);
    return data.data;
  },

  async update(id: string, payload: UpdateCapturedPayload): Promise<CapturedPokemon> {
    const { data } = await backendClient.put<ApiEnvelope<CapturedPokemon>>(
      `/captured/${id}`,
      payload,
    );
    return data.data;
  },

  async remove(id: string): Promise<void> {
    await backendClient.delete(`/captured/${id}`);
  },
};
