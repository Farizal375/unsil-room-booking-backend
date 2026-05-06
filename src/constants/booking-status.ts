import { BookingStatus } from '@prisma/client';

export const BookingStatuses = {
  PENDING: BookingStatus.PENDING,
  APPROVED: BookingStatus.APPROVED,
  REJECTED: BookingStatus.REJECTED,
  CANCELLATION_REQUESTED: BookingStatus.CANCELLATION_REQUESTED,
  CANCELLED: BookingStatus.CANCELLED,
  COMPLETED: BookingStatus.COMPLETED
} as const;
