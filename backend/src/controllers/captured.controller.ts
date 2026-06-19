import { Request, Response } from 'express';
import { capturedService } from '@/services/captured.service';
import { asyncHandler } from '@/utils/asyncHandler';

/**
 * Camada de controle (Controller).
 * Apenas adapta HTTP <-> serviço: lê dados já validados da requisição,
 * chama o service e devolve a resposta com o status correto.
 */
export const capturedController = {
  index: asyncHandler(async (_req: Request, res: Response) => {
    const data = await capturedService.list();
    res.status(200).json({ status: 'success', data });
  }),

  show: asyncHandler(async (req: Request, res: Response) => {
    const data = await capturedService.getById(req.params.id);
    res.status(200).json({ status: 'success', data });
  }),

  store: asyncHandler(async (req: Request, res: Response) => {
    const data = await capturedService.create(req.body);
    res.status(201).json({ status: 'success', data });
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const data = await capturedService.update(req.params.id, req.body);
    res.status(200).json({ status: 'success', data });
  }),

  destroy: asyncHandler(async (req: Request, res: Response) => {
    await capturedService.remove(req.params.id);
    res.status(204).send();
  }),
};
