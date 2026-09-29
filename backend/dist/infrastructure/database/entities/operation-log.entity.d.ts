import { BaseEntityModel } from './base.entity';
export declare class OperationLogEntity extends BaseEntityModel {
    userId: string | null;
    userName: string | null;
    realName: string | null;
    module: string;
    action: string;
    bizId: string | null;
    requestPath: string | null;
    method: string | null;
    paramsText: string | null;
    resultText: string | null;
    success: number;
    errorMessage: string | null;
    cost: number;
    ip: string | null;
    userAgent: string | null;
}
