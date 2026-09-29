import { BaseEntityModel } from './base.entity';
export declare class PolicyCollectRunEntity extends BaseEntityModel {
    jobId: string;
    jobName: string;
    status: string;
    currentStep: null | string;
    progress: number;
    stepMessage: null | string;
    startedAt: Date | null;
    finishedAt: Date | null;
    searchedKeywords: null | string;
    totalCount: number;
    newCount: number;
    changedCount: number;
    sameCount: number;
    uncertainCount: number;
    ignoredCount: number;
    errorMessage: null | string;
    aiTaskId: null | string;
}
