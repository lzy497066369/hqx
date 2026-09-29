import { BaseEntityModel } from './base.entity';
export declare class AppClientEntity extends BaseEntityModel {
    appCode: string;
    clientId: string;
    clientType: string;
    redirectUris: string | null;
    postLogoutRedirectUris: string | null;
    status: number;
}
