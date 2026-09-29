export declare class EnterpriseWorkspaceShareholderDto {
    citizenType?: 1 | 2 | 3 | null;
    idCard?: null | string;
    investMoney?: null | number | string;
    name?: null | string;
}
export declare class EnterpriseWorkspaceBasicProfileDto {
    address?: null | string;
    companyIntro?: null | string;
    companyName?: null | string;
    contactEmail?: null | string;
    contactFax?: null | string;
    contactIdCard?: null | string;
    contactMobile?: null | string;
    contactName?: null | string;
    contactPhone?: null | string;
    isInvest?: 0 | 1 | null;
    isIpo?: 0 | 1 | null;
    legalPersonIdCard?: null | string;
    legalPersonName?: null | string;
    legalPersonPhone?: null | string;
    listedCode?: null | string;
    mainAreas?: null | string[];
    province?: null | string;
    city?: null | string;
    district?: null | string;
    registerCapital?: null | number | string;
    registerDate?: null | string;
    registerType?: null | string;
    taxId?: null | string;
    technologyArea?: null | string;
    vcAmount?: null | number | string;
    zipCode?: null | string;
    shareholders?: EnterpriseWorkspaceShareholderDto[];
}
export declare class EnterpriseWorkspaceDeclarationReviewDto {
    action: 'approve' | 'return';
    comment?: string;
}
export declare class EnterpriseWorkspaceContactDto {
    email?: null | string;
    isDefault?: boolean;
    name: string;
    phone?: null | string;
    position?: null | string;
    remark?: null | string;
    roleName?: null | string;
}
export declare class EnterpriseWorkspaceFinancialRecordDto {
    year: string;
    totalRevenue?: null | number;
    netProfit?: null | number;
    netAssets?: null | number;
    rdExpense?: null | number;
    highTechIncome?: null | number;
    mainBusinessIncome?: null | number;
    lrTotal?: null | number;
    zxc?: null | number;
    fz?: null | number;
    fzl?: null | string;
    xxsr?: null | number;
    remark?: null | string;
    rdPersonnelCost?: null | number;
    rdDirectInput?: null | number;
    rdDepreciation?: null | number;
    rdIntangibleAmortization?: null | number;
    rdDesignFee?: null | number;
    rdEquipmentDebuggingFee?: null | number;
    rdEntrustedDevelopment?: null | number;
    rdOtherExpense?: null | number;
}
export declare class EnterpriseWorkspaceTaxAuditDto {
    fileClass?: null | number;
    filePath?: null | string;
    remark?: null | string;
    taxCategory?: null | string;
    year: string;
}
export declare class EnterpriseWorkspaceEmployeeDto {
    annualWorkDays?: null | number;
    department?: null | string;
    entryDate?: null | string;
    idCard?: null | string;
    isActive?: boolean;
    isKjyf?: boolean;
    position?: null | string;
    rdProjects?: null | string;
    remark?: null | string;
    ygXl?: null | number;
    ygZc?: null | number;
    educationFile?: null | string;
    laborContractFile?: null | string;
    socialSecurityFile?: null | string;
    titleFile?: null | string;
    ygLx?: null | number;
    ygLxgg?: boolean;
    ygNl?: null | number;
    ygQr?: boolean;
    ygSex?: null | number;
    ygWj?: boolean;
    ygFiles?: null | string;
    ygName: string;
}
export declare class EnterpriseWorkspaceIntellectualPropertyDto {
    advancedDegree?: null | string;
    applyDate?: null | string;
    authorizeDate?: null | string;
    inventor?: null | string;
    ipLevel?: null | string;
    isCoreIp?: boolean;
    obtainMethod?: null | string;
    remark?: null | string;
    rightHolder?: null | string;
    relatedPsIds?: string[];
    relatedRdIds?: string[];
    relatedTransformationIds?: string[];
    softWorkFile?: null | string;
    softWorkNum?: null | string;
    softWorkStatus?: null | number;
    softWorkName: string;
    softWorkType?: null | number;
    supportEffect?: null | string;
}
export declare class EnterpriseWorkspaceResearchProjectDto {
    fundSource?: null | number;
    coreTechnology?: null | string;
    endDate?: null | string;
    fundAmount?: null | string;
    lxbgFile?: null | string;
    innovationPoints?: null | string;
    initDate?: null | string;
    kyProjectDes?: null | string;
    kyProjectLeader?: null | string;
    kyProjectName: string;
    kyProjectNum?: null | string;
    kyProjectStatus?: null | number;
    projectType?: null | string;
    rdBudget?: null | string;
    rdExpenseTotal?: null | string;
    rdOrganizationMethod?: null | string;
    relatedIpIds?: string[];
    relatedPsIds?: string[];
    relatedTransformationIds?: string[];
    remark?: null | string;
    stageResult?: null | string;
}
export declare class EnterpriseWorkspaceProductServiceDto {
    competitiveAdvantage?: null | string;
    highTechIncome?: null | string;
    lastYearIncome?: null | string;
    proofFiles?: null | string;
    psCode?: null | string;
    relatedContractIds?: string[];
    relatedInvoiceIds?: string[];
    techField?: null | string;
    techSource?: null | string;
    techDescription?: null | string;
    techIndex?: null | string;
    remark?: null | string;
    relatedIpIds?: string[];
    relatedRdIds?: string[];
    relatedTransformationIds?: string[];
    psName: string;
}
export declare class EnterpriseWorkspaceTransformationDto {
    applicationScene?: null | string;
    customerName?: null | string;
    proofFiles?: null | string;
    relatedContractIds?: string[];
    relatedInvoiceIds?: string[];
    relatedIpIds?: string[];
    relatedPsIds?: string[];
    relatedRdIds?: string[];
    remark?: null | string;
    transformationIncome?: null | string;
    transformationMethod?: null | string;
    transformationName: string;
    transformationCode?: null | string;
}
export declare class EnterpriseWorkspaceContractDto {
    endDate?: null | string;
    htDes?: null | string;
    htMoney?: null | string;
    htName: string;
    htNum?: null | string;
    htPath?: null | string;
    htStatus?: null | number;
    khName?: null | string;
    qdDate?: null | string;
    startDate?: null | string;
}
export declare class EnterpriseWorkspaceInvoiceDto {
    fpDate?: null | string;
    fpMoney?: null | string;
    fpNum: string;
    fpPath?: null | string;
    fpStatus?: null | number;
    htId?: null | string;
    remark?: null | string;
    zfDate?: null | string;
}
export declare class EnterpriseWorkspaceDocumentDto {
    fileClass?: null | number;
    filePath?: null | string;
    fileRemark?: null | string;
    fileStartDate?: null | string;
    fileStatus?: null | number;
    fileTitle: string;
    fileVersion?: null | string;
}
export declare class EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto {
    keys?: string[];
}
export declare class EnterpriseWorkspaceCertificateDto {
    qualificationCode: string;
    validUntil?: null | string;
    zsClass?: null | number;
    zsName: string;
    zsPath?: null | string;
}
export declare class EnterpriseWorkspaceBatchDeleteDto {
    ids: string[];
}
export declare class EnterpriseWorkspaceAccountDto {
    bEmail?: null | string;
    bPhone?: null | string;
    charge?: null | string;
    endDate?: null | string;
    gsbm?: null | string;
    ptName: string;
    ptUrl?: null | string;
    remark?: null | string;
    zhNumber: string;
    zhPassword?: null | string;
    zhStatus?: null | number;
    zhType?: null | number;
}
export declare class EnterpriseWorkspaceDeclarationDraftDto {
    projectId: string;
}
