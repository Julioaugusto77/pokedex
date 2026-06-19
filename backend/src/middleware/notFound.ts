import { Request, Response } from 'express';

/**
 * Middleware para rotas inexistentes (404).
 */
export const notFound = (req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: `Rota não encontrada: ${req.method} ${req.originalUrl}`,
  });
};
