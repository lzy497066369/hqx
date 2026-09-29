import { BaseEntityModel } from './base.entity';
export declare class EnterpriseMaterialParseErrorEntity extends BaseEntityModel {
    enterpriseId: string;
    materialId: string;
    sheetName: null | string;
    rowNumber: null | number;
    fieldName: null | string;
    rawValue: null | string;
    errorMessage: string;
    suggestion: null | string;
}
