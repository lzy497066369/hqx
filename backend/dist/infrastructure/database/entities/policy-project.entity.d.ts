import { BaseEntityModel } from './base.entity';
export declare class PolicyProjectEntity extends BaseEntityModel {
    code: string;
    name: string;
    policyType: string | null;
    applicableObjects: string | null;
    basicDescription: string | null;
    enabled: number;
    sortNum: number;
    remark: string | null;
}
