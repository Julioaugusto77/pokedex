import 'dotenv/config';

/**
 * Centraliza a leitura das variáveis de ambiente.
 * Mantém valores padrão seguros para o ambiente de desenvolvimento.
 */
export const env = {
  port: Number(process.env.PORT) || 3333,
  corsOrigin: process.env.CORS_ORIGIN ?? '*',
  databaseUrl: process.env.DATABASE_URL ?? 'file:./dev.db',
} as const;
