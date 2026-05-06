import type { NextFunction, Request, Response } from 'express';
import type { ApiErrorResponse } from '../types/api';
import { ZodError } from 'zod';
import { AppError } from '../utils/app-error';
import { errorResponse } from '../utils/api-response';

export function errorHandler(
  error: unknown,
  req: Request,
  res: Response<ApiErrorResponse>,
  next: NextFunction
): Response {
  void req;
  void next;

  if (error instanceof AppError) {
    return errorResponse(res, error.message, error.errors, error.statusCode);
  }

  if (error instanceof ZodError) {
    return errorResponse(res, 'Validation failed', error.flatten(), 400);
  }

  if (error instanceof Error) {
    console.error(error);
    return errorResponse(res, error.message, null, 500);
  }

  console.error(error);
  return errorResponse(res, 'Internal Server Error', null, 500);
}
