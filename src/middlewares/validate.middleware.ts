import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';

export function validateBody<TBody>(schema: ZodSchema<TBody>) {
  return (req: Request, res: Response, next: NextFunction): void => {
    void res;
    req.body = schema.parse(req.body);
    next();
  };
}
