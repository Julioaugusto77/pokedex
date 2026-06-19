import { PrismaClient } from '@prisma/client';

/**
 * Instância única (singleton) do PrismaClient.
 * Reutilizada em toda a aplicação para evitar múltiplas conexões.
 */
export const prisma = new PrismaClient();
