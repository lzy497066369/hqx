import { BaseEntityModel } from './base.entity';
import { RoleEntity } from './role.entity';
import { UserEntity } from './user.entity';
export declare class UserRoleEntity extends BaseEntityModel {
    userId: string;
    roleId: string;
    user: UserEntity;
    role: RoleEntity;
}
