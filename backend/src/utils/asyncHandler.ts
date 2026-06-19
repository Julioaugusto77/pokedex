import { NextFunction, Request, Response } from 'express';

type AsyncController = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

/**
 * Encapsula controllers assíncronos para encaminhar qualquer erro
 * ao middleware de tratamento, evitando try/catch repetido.
 */
export const asyncHandler =
  (fn: AsyncController) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
