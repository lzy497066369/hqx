import { BaseEntityModel } from './base.entity';
export declare class EnterpriseCertificateRecordEntity extends BaseEntityModel {
    enterpriseId: string;
    zsName: null | string;
    zsClass: null | number;
    qualificationCode: null | string;
    validUntil: Date | null;
    zsPath: null | string;
    status: number;
}
