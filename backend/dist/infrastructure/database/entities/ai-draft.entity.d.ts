import { BaseEntityModel } from './base.entity';
export declare class AiDraftEntity extends BaseEntityModel {
    enterpriseId: string;
    taskId: null | string;
    draftType: string;
    status: string;
    sourceIds: null | string;
    draftPayload: null | string;
    approvedRecordId: null | string;
    reviewedBy: null | string;
    reviewedAt: Date | null;
}
