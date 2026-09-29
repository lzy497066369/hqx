import { BaseEntityModel } from './base.entity';
import { EnterpriseEntity } from './enterprise.entity';
import { UserEntity } from './user.entity';
export declare class EnterpriseUserEntity extends BaseEntityModel {
    enterpriseId: string;
    userId: string;
    isDefault: number;
    status: number;
    remark: null | string;
    enterprise: EnterpriseEntity;
    user: UserEntity;
}
