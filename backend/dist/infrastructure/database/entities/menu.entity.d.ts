import type { PortalType } from '../../../common/types/portal-type';
import { BaseEntityModel } from './base.entity';
export declare class MenuEntity extends BaseEntityModel {
    portalType: PortalType;
    appCode: string;
    parentId: string | null;
    name: string;
    path: string;
    component: string | null;
    redirectPath: string | null;
    menuType: string;
    icon: string | null;
    title: string;
    orderNum: number;
    status: number;
    authCode: string | null;
}
