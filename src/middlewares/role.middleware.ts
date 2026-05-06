import type { UserRole } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/app-error';

export function roleMiddleware(allowedRoles: readonly UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    void res;

    if (!req.user) {
      throw new AppError('Unauthorized', 401);
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError('Forbidden', 403);
    }

    next();
  };
}
