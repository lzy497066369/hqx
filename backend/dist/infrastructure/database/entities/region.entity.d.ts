import { BaseEntityModel } from './base.entity';
export declare class RegionEntity extends BaseEntityModel {
    parentId: string | null;
    name: string;
    level: string;
    leaderUserId: string | null;
    leaderName: string | null;
    status: number;
    sortNum: number;
    remark: string | null;
}
