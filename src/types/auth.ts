import type { UserRole, UserStatus } from '@prisma/client';

export type AuthJwtPayload = {
  userId: string;
  email: string;
  role: UserRole;
  status: UserStatus;
};

export type TokenPair = {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresIn: '1h';
  refreshTokenExpiresIn: '30d';
};
