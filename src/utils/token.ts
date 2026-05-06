import { createHash, randomBytes } from 'crypto';

export function createOpaqueRefreshToken(): string {
  return randomBytes(64).toString('hex');
}

export function hashRefreshToken(refreshToken: string): string {
  return createHash('sha256').update(refreshToken).digest('hex');
}
