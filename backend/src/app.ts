import cors from 'cors';
import express from 'express';
import { env } from '@/config/env';
import { errorHandler } from '@/middleware/errorHandler';
import { notFound } from '@/middleware/notFound';
import { apiRoutes } from '@/routes';

/**
 * Configuração da aplicação Express.
 * Mantida separada do server para facilitar testes e reuso.
 */
export const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.use('/api', apiRoutes);

// 404 e tratador de erros sempre por último.
app.use(notFound);
app.use(errorHandler);
