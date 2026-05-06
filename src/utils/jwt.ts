import jwt from 'jsonwebtoken';
import { UserRole, UserStatus } from '@prisma/client';
import { env } from '../config/env';
import { AppError } from './app-error';
import type { AuthJwtPayload } from '../types/auth';

function isAuthJwtPayload(value: unknown): value is AuthJwtPayload {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const payload = value as Record<string, unknown>;

  return (
    typeof payload.userId === 'string' &&
    typeof payload.email === 'string' &&
    Object.values(UserRole).includes(payload.role as UserRole) &&
    Object.values(UserStatus).includes(payload.status as UserStatus)
  );
}

export function signAccessToken(payload: AuthJwtPayload): string {
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN
  });
}

export function verifyAccessToken(token: string): AuthJwtPayload {
  const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);

  if (!isAuthJwtPayload(decoded)) {
    throw new AppError('Invalid access token payload', 401);
  }

  return decoded;
}
