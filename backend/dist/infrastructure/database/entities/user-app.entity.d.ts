import type { PortalType } from '../../../common/types/portal-type';
import { BaseEntityModel } from './base.entity';
export declare class UserAppEntity extends BaseEntityModel {
    userId: string;
    appCode: string;
    portalType: PortalType;
    homePath: string | null;
    isDefault: number;
    status: number;
}
