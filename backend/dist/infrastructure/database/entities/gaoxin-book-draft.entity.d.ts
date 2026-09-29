import { BaseEntityModel } from './base.entity';
export declare class GaoxinBookDraftEntity extends BaseEntityModel {
    declarationId: string;
    enterpriseId: string;
    projectId: string;
    readonlySnapshotJson: null | string;
    supplementalJson: null | string;
    completionRate: number | string;
    status: string;
}
