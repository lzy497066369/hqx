import { BaseEntityModel } from './base.entity';
import { EnterpriseEntity } from './enterprise.entity';
import { UserEntity } from './user.entity';
export declare class EnterpriseOwnerEntity extends BaseEntityModel {
    enterpriseId: string;
    userId: string;
    status: number;
    remark: null | string;
    enterprise: EnterpriseEntity;
    user: UserEntity;
}
