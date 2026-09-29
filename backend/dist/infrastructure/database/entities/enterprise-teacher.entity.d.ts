import { BaseEntityModel } from './base.entity';
import { EnterpriseEntity } from './enterprise.entity';
import { UserEntity } from './user.entity';
export declare class EnterpriseTeacherEntity extends BaseEntityModel {
    enterpriseId: string;
    teacherUserId: string;
    status: number;
    remark: null | string;
    enterprise: EnterpriseEntity;
    teacher: UserEntity;
}
