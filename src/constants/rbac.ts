import type { RolePermissionMap } from '@/types/rbac';

export const ROLE_PERMISSIONS: RolePermissionMap = {
  guest: ['profile:read'],
  member: ['profile:read', 'profile:write', 'record:read', 'record:write', 'community:publish'],
  admin: [
    'profile:read',
    'profile:write',
    'record:read',
    'record:write',
    'community:publish',
    'admin:manage',
  ],
};
