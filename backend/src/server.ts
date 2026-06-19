import { app } from './app';
import { env } from './config/env';

/**
 * Ponto de entrada do servidor HTTP.
 */
app.listen(env.port, () => {
  console.log(`🚀 API da Pokédex rodando em http://localhost:${env.port}/api`);
});
