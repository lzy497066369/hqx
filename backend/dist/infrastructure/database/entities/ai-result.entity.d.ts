import { BaseEntityModel } from './base.entity';
export declare class AiResultEntity extends BaseEntityModel {
    taskId: string;
    scene: string;
    summary: string | null;
    structuredResult: string | null;
    confidence: string | null;
    status: string;
    confirmedBy: string | null;
    confirmedAt: Date | null;
}
