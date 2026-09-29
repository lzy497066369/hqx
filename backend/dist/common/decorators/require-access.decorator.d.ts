export declare const REQUIRED_PERMISSIONS_KEY = "required_permissions";
export declare const REQUIRED_ROLES_KEY = "required_roles";
export declare const RequirePermissions: (...permissions: string[]) => import("@nestjs/common").CustomDecorator<string>;
export declare const RequireRoles: (...roles: string[]) => import("@nestjs/common").CustomDecorator<string>;
