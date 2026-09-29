import type { PortalType } from '../../../common/types/portal-type';
import { BaseEntityModel } from './base.entity';
export declare class AppEntity extends BaseEntityModel {
    code: string;
    name: string;
    defaultPortal: PortalType;
    remark: string | null;
    status: number;
}
