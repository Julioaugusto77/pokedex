import { z } from 'zod';

/**
 * Schemas de validação para os payloads do CRUD de capturados.
 * Centralizam as regras e geram mensagens de erro consistentes.
 */
export const createCapturedSchema = z.object({
  pokemonId: z.number().int().positive(),
  name: z.string().min(1, 'name é obrigatório'),
  image: z.string().url('image deve ser uma URL válida'),
  type: z.string().min(1, 'type é obrigatório'),
  nickname: z.string().min(1, 'nickname é obrigatório').max(40),
  level: z.number().int().min(1).max(100).default(1),
  notes: z.string().max(500).optional().nullable(),
});

export const updateCapturedSchema = z
  .object({
    nickname: z.string().min(1).max(40).optional(),
    level: z.number().int().min(1).max(100).optional(),
    notes: z.string().max(500).optional().nullable(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo para atualizar',
  });

export const idParamSchema = z.object({
  id: z.string().uuid('id inválido'),
});

export type CreateCapturedInput = z.infer<typeof createCapturedSchema>;
export type UpdateCapturedInput = z.infer<typeof updateCapturedSchema>;
