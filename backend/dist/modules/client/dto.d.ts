export declare class UpdateClientMeDto {
    name?: string;
    realName?: string;
    phone?: null | string;
    mobile?: null | string;
    email?: null | string;
    position?: null | string;
    roleInCompany?: null | string;
}
export declare class SwitchCurrentCompanyDto {
    companyId?: string;
    enterpriseId?: string;
}
export declare class BindCompanyDto {
    creditCode: string;
    enterpriseName: string;
    contactName?: null | string;
    contactPhone?: null | string;
    contactEmail?: null | string;
    remark?: null | string;
}
export declare class UpdateClientEnterpriseProfileDto {
    name?: null | string;
    shortName?: null | string;
    creditCode?: null | string;
    legalPerson?: null | string;
    contactName?: null | string;
    contactPhone?: null | string;
    contactEmail?: null | string;
    industry?: null | string;
    enterpriseType?: null | string;
    province?: null | string;
    city?: null | string;
    district?: null | string;
    address?: null | string;
    remark?: null | string;
}
export declare class SaveClientEnterpriseContactDto {
    name: string;
    phone?: null | string;
    email?: null | string;
    position?: null | string;
    roleName?: null | string;
    isDefault?: boolean;
    remark?: null | string;
}
export declare class SaveClientEnterpriseShareholderDto {
    citizen_type?: null | number;
    id?: string;
    idcard?: null | string;
    invest_money?: null | number | string;
    xname?: null | string;
}
export declare class SaveClientEnterpriseBasicProfileDto {
    company_address?: null | string;
    company_name?: null | string;
    companyIntro?: null | string;
    contacts_email?: null | string;
    contacts_fax?: null | string;
    contacts_idcard?: null | string;
    contacts_mobile?: null | string;
    contacts_name?: null | string;
    contacts_phone?: null | string;
    is_invest?: 0 | 1 | null;
    is_ipo?: 0 | 1 | null;
    js_areas?: null | string;
    le_person_idcard?: null | string;
    le_person_name?: null | string;
    le_person_phone?: null | string;
    listedCode?: null | string;
    main_areas?: null | string | string[];
    register_capital?: null | number | string;
    register_date?: null | string;
    register_type?: null | string;
    shareholders?: SaveClientEnterpriseShareholderDto[];
    tax_id?: null | string;
    vcAmount?: null | number | string;
    zip_code?: null | string;
}
export declare class SaveClientEnterpriseRecordDto {
    data: Record<string, unknown>;
}
export declare class UpdateClientAiDraftDto {
    data: Record<string, unknown>;
}
export declare class ApproveClientAiDraftsDto {
    ids?: Array<number | string>;
}
export declare class AdoptClientGaoxinDocumentPackageDto {
    keys?: string[];
}
export declare class CreateClientIpRecognitionTaskDto {
    ids?: Array<number | string>;
    materialIds?: Array<number | string>;
}
export declare class CreateClientTransformationGenerationDto {
    businessMode?: 'auto' | 'mixed' | 'product' | 'service';
    includeExisting?: boolean;
    ipIds?: Array<number | string>;
    targetCount?: number;
}
export declare class CreateClientResearchGenerationDto {
    endDate: string;
    initDate: string;
    ipIds?: Array<number | string>;
    leader?: null | string;
    rdBudget?: null | string;
    remark?: null | string;
    technicalField?: null | string;
}
export declare class CreateClientResearchAutoMatchDto {
    ipIds?: Array<number | string>;
    targetCount?: number;
}
export declare class CreateClientProductServiceGenerationDto {
    businessMode?: 'auto' | 'mixed' | 'product' | 'service';
    includeExisting?: boolean;
    rdIds?: Array<number | string>;
    targetCount?: number;
}
export declare class ClientProjectMaterialCheckDto {
    declarationId?: string;
    regionId?: string;
}
export declare class SaveClientGaoxinBookDraftDto {
    supplemental?: Record<string, unknown>;
}
export declare class ClientDeclarationFlowActionDto {
    action?: 'advance';
}
