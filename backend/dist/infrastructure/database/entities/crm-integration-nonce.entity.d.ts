import { BaseEntityModel } from './base.entity';
export declare class CrmIntegrationNonceEntity extends BaseEntityModel {
    clientId: string;
    nonce: string;
    expiresAt: Date;
}
