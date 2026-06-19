import { Router } from 'express';
import { capturedService } from '@/services/captured.service';
import { asyncHandler } from '@/utils/asyncHandler';
import { capturedRoutes } from './captured.routes';

/**
 * Agregador de rotas da API.
 */
const router = Router();

// Healthcheck simples + total de capturados (usado no Perfil do app).
router.get(
  '/health',
  asyncHandler(async (_req, res) => {
    const totalCaptured = await capturedService.count();
    res.json({ status: 'success', uptime: process.uptime(), totalCaptured });
  }),
);

router.use('/captured', capturedRoutes);

export { router as apiRoutes };
