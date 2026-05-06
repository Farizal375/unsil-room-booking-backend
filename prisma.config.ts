import path from 'node:path';
import { config as loadEnv } from 'dotenv';
import { defineConfig } from 'prisma/config';

loadEnv({
  path: path.resolve(process.cwd(), '.env'),
  override: true
});

function getRequiredEnv(key: 'DIRECT_URL'): string {
  const value = process.env[key];

  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`${key} is required in .env for Prisma migration`);
  }

  return value;
}

export default defineConfig({
  engine: 'classic',
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations'
  },
  datasource: {
    url: getRequiredEnv('DIRECT_URL')
  }
});