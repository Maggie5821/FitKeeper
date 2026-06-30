export type Role = 'guest' | 'member' | 'admin';

export type Permission =
  | 'profile:read'
  | 'profile:write'
  | 'record:read'
  | 'record:write'
  | 'community:publish'
  | 'admin:manage';

export type RolePermissionMap = Record<Role, readonly Permission[]>;
