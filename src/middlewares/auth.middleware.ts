import { UserStatus } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { AppError } from '../utils/app-error';
import { verifyAccessToken } from '../utils/jwt';

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  void res;

  const authorization = req.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    throw new AppError('Unauthorized', 401);
  }

  const token = authorization.replace('Bearer ', '').trim();
  const payload = verifyAccessToken(token);

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      status: true,
      deletedAt: true
    }
  });

  if (!user || user.deletedAt || user.status !== UserStatus.ACTIVE) {
    throw new AppError('User is inactive or not found', 401);
  }

  req.user = payload;
  next();
}
