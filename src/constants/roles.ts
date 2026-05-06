import { UserRole } from '@prisma/client';

export const Roles = {
  USER: UserRole.USER,
  ADMIN: UserRole.ADMIN
} as const;
