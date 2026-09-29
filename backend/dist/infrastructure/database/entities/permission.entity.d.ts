import type { PortalType } from '../../../common/types/portal-type';
import { BaseEntityModel } from './base.entity';
import { RolePermissionEntity } from './role-permission.entity';
export declare class PermissionEntity extends BaseEntityModel {
    portalType: PortalType;
    appCode: string;
    code: string;
    name: string;
    type: string;
    status: number;
    rolePermissions?: RolePermissionEntity[];
}
