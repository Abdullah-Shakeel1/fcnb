import { PrismaClient } from '@prisma/client';
import { createPool } from 'mysql2/promise';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  pool: ReturnType<typeof createPool> | undefined;
};

const databaseUrl = process.env.DATABASE_URL || 'mysql://root@localhost:3306/military_recruitment';

if (!globalForPrisma.pool) {
  globalForPrisma.pool = createPool(databaseUrl);
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    // @ts-expect-error - Prisma 7 adapter configuration
    adapter: globalForPrisma.pool,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
