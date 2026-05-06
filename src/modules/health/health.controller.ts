import type { Request, Response } from 'express';
import { ResponseMessage } from '../../constants/response-message';
import type { ApiResponse } from '../../types/api';
import { successResponse } from '../../utils/api-response';
import { getHealthStatus, type HealthStatus } from './health.service';

export function checkHealth(
  req: Request,
  res: Response<ApiResponse<HealthStatus>>
): Response<ApiResponse<HealthStatus>> {
  void req;
  return successResponse<HealthStatus>(
    res,
    ResponseMessage.HEALTH_OK,
    getHealthStatus()
  );
}
