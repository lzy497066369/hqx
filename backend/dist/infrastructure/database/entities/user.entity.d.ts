import type { PortalType } from '../../../common/types/portal-type';
import { BaseEntityModel } from './base.entity';
import { UserRoleEntity } from './user-role.entity';
export declare class UserEntity extends BaseEntityModel {
    portalType: PortalType;
    username: string;
    password: string;
    realName: string;
    homePath: string | null;
    avatarPath: string | null;
    phone: string | null;
    email: string | null;
    deptId: string | null;
    remark: string | null;
    status: number;
    deptName: string | null;
    userRoles?: UserRoleEntity[];
}
