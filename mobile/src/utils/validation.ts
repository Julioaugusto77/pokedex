import { z } from 'zod';

/**
 * Schema de validação do formulário de captura/edição.
 * Compartilhado entre as telas Capturar e Editar via React Hook Form.
 */
export const capturedFormSchema = z.object({
  nickname: z
    .string()
    .trim()
    .min(1, 'Informe um apelido')
    .max(40, 'Máximo de 40 caracteres'),
  level: z.coerce
    .number({ invalid_type_error: 'Nível deve ser um número' })
    .int('Use um número inteiro')
    .min(1, 'Mínimo 1')
    .max(100, 'Máximo 100'),
  notes: z.string().trim().max(500, 'Máximo de 500 caracteres').optional(),
});

export type CapturedFormValues = z.infer<typeof capturedFormSchema>;
