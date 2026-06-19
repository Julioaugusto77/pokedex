import { Router } from 'express';
import { capturedController } from '@/controllers/captured.controller';
import { validate } from '@/middleware/validate';
import {
  createCapturedSchema,
  idParamSchema,
  updateCapturedSchema,
} from '@/validators/captured.schema';

/**
 * Rotas do recurso "captured".
 * As rotas apenas declaram o caminho, a validação e o controller.
 * Nenhuma regra de negócio vive aqui.
 */
const router = Router();

router.get('/', capturedController.index);

router.get('/:id', validate(idParamSchema, 'params'), capturedController.show);

router.post('/', validate(createCapturedSchema), capturedController.store);

router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(updateCapturedSchema),
  capturedController.update,
);

router.delete('/:id', validate(idParamSchema, 'params'), capturedController.destroy);

export { router as capturedRoutes };
