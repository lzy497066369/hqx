import { BaseEntityModel } from './base.entity';
export declare class DeptEntity extends BaseEntityModel {
    parentId: string | null;
    name: string;
    status: number;
    remark: string | null;
    sortNum: number;
}
