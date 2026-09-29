import { BaseEntityModel } from './base.entity';
export declare class AiTaskEntity extends BaseEntityModel {
    scene: string;
    bizType: string;
    bizId: string;
    status: string;
    inputSnapshot: string | null;
    resultId: string | null;
    errorMessage: string | null;
    createdBy: string | null;
    finishedAt: Date | null;
}
