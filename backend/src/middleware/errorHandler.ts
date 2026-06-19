import { NextFunction, Request, Response } from 'express';
import { AppError } from '@/utils/AppError';

/**
 * Middleware central de tratamento de erros.
 * Converte erros conhecidos (AppError) em respostas HTTP adequadas
 * e protege contra vazamento de detalhes em erros inesperados.
 */
export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
  }

  console.error('[Erro inesperado]', err);

  return res.status(500).json({
    status: 'error',
    message: 'Erro interno do servidor',
  });
};
