import { BaseEntityModel } from './base.entity';
export declare class EnterpriseContactEntity extends BaseEntityModel {
    enterpriseId: string;
    name: string;
    phone: null | string;
    email: null | string;
    position: null | string;
    roleName: null | string;
    isDefault: number;
    status: number;
    remark: null | string;
}
