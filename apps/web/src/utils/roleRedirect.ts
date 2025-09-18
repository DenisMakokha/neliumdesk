import { User } from '../types';

export const getDashboardRouteForRole = (user: User): string => {
  switch (user.role) {
    case 'ADMIN':
      return '/dashboard/executive';
    case 'AGENT':
      return '/dashboard/agent';
    case 'REQUESTER':
      return '/dashboard/client';
    default:
      return '/dashboard';
  }
};

export const getDefaultRouteForRole = (role: string): string => {
  switch (role) {
    case 'ADMIN':
      return '/dashboard/executive';
    case 'AGENT':
      return '/dashboard/agent';
    case 'REQUESTER':
      return '/dashboard/client';
    default:
      return '/dashboard';
  }
};
