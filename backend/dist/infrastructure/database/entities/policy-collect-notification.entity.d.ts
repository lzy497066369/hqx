import { BaseEntityModel } from './base.entity';
export declare class PolicyCollectNotificationEntity extends BaseEntityModel {
    jobId: null | string;
    runId: null | string;
    runItemId: null | string;
    type: string;
    title: string;
    content: null | string;
    targetUserId: null | string;
    status: string;
    readAt: Date | null;
}
