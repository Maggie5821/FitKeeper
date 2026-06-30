import { ROLE_PERMISSIONS } from '@/constants/rbac';
import type { Permission, Role } from '@/types/rbac';

export const canAccess = (role: Role, permission: Permission): boolean =>
  ROLE_PERMISSIONS[role].includes(permission);
