import { BaseEntityModel } from './base.entity';
export declare class CrmIntegrationClientEntity extends BaseEntityModel {
    appId: string;
    name: string;
    allowedIpCidrs: null | string;
    rateLimitPerMinute: number;
    status: number;
}
