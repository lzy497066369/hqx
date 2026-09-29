import { BaseEntityModel } from './base.entity';
export declare class CrmIntegrationKeyEntity extends BaseEntityModel {
    clientId: string;
    keyId: string;
    secretEncrypted: string;
    scopes: string;
    status: number;
    expiresAt: Date | null;
    lastUsedAt: Date | null;
}
