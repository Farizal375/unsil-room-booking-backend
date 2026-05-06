import type { Response } from 'express';
import type { ApiErrorResponse, ApiResponse, ApiSuccessResponse } from '../types/api';

export function successResponse<T>(
  res: Response<ApiResponse<T>>,
  message: string,
  data: T | null = null,
  statusCode = 200
): Response<ApiResponse<T>> {
  const body: ApiSuccessResponse<T> = {
    success: true,
    message,
    data
  };

  return res.status(statusCode).json(body);
}

export function errorResponse(
  res: Response<ApiErrorResponse>,
  message: string,
  errors: unknown = null,
  statusCode = 500
): Response<ApiErrorResponse> {
  return res.status(statusCode).json({
    success: false,
    message,
    errors
  });
}
