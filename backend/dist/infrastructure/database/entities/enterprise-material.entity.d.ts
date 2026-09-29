import { BaseEntityModel } from './base.entity';
export declare class EnterpriseMaterialEntity extends BaseEntityModel {
    enterpriseId: string;
    templateId: null | string;
    templateName: null | string;
    materialType: null | string;
    fileName: null | string;
    filePath: null | string;
    status: string;
    errorCount: number;
    remark: null | string;
}
