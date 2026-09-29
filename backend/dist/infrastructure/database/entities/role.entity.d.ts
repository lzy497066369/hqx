import type { PortalType } from '../../../common/types/portal-type';
import { BaseEntityModel } from './base.entity';
import { RolePermissionEntity } from './role-permission.entity';
import { UserRoleEntity } from './user-role.entity';
export declare class RoleEntity extends BaseEntityModel {
    portalType: PortalType;
    appCode: string;
    code: string;
    name: string;
    remark: string | null;
    status: number;
    userRoles?: UserRoleEntity[];
    rolePermissions?: RolePermissionEntity[];
}
