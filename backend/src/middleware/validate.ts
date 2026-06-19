import { NextFunction, Request, Response } from 'express';
import { ZodSchema } from 'zod';

type RequestPart = 'body' | 'params' | 'query';

/**
 * Middleware genérico de validação com Zod.
 * Valida a parte indicada da requisição e substitui pelo dado já
 * tipado/sanitizado. Em caso de falha, encaminha 400 com os detalhes.
 */
export const validate =
  (schema: ZodSchema, part: RequestPart = 'body') =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[part]);

    if (!result.success) {
      const issues = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));

      return res.status(400).json({
        status: 'error',
        message: 'Erro de validação',
        issues,
      });
    }

    req[part] = result.data;
    return next();
  };
