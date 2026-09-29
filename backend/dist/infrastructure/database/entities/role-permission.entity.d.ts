import { BaseEntityModel } from './base.entity';
import { PermissionEntity } from './permission.entity';
import { RoleEntity } from './role.entity';
export declare class RolePermissionEntity extends BaseEntityModel {
    roleId: string;
    permissionId: string;
    role: RoleEntity;
    permission: PermissionEntity;
}
