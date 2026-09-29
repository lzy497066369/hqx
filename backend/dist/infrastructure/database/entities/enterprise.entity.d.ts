import { BaseEntityModel } from './base.entity';
export declare class EnterpriseEntity extends BaseEntityModel {
    code: string;
    name: string;
    shortName: null | string;
    creditCode: string;
    legalPerson: null | string;
    contactName: null | string;
    contactPhone: null | string;
    contactEmail: null | string;
    industry: null | string;
    enterpriseType: null | string;
    province: null | string;
    city: null | string;
    district: null | string;
    address: null | string;
    profileStatus: string;
    status: number;
    source: null | string;
    remark: null | string;
}
