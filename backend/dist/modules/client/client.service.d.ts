import type { Request, Response } from 'express';
import { Repository } from 'typeorm';
import type { CurrentUser } from '../../common/interfaces/current-user.interface';
import { IamCompanyScopeService } from '../../common/auth/iam-company-scope.service';
import { AiDraftEntity } from '../../infrastructure/database/entities/ai-draft.entity';
import { AiResultEntity } from '../../infrastructure/database/entities/ai-result.entity';
import { AiTaskEntity } from '../../infrastructure/database/entities/ai-task.entity';
import { ClientUserProfileEntity } from '../../infrastructure/database/entities/client-user-profile.entity';
import { ClientDeclarationEntity } from '../../infrastructure/database/entities/client-declaration.entity';
import { DeclarationSchemeEntity } from '../../infrastructure/database/entities/declaration-scheme.entity';
import { DeclarationPresetEntity } from '../../infrastructure/database/entities/declaration-preset.entity';
import { DeclarationMaterialCheckEntity } from '../../infrastructure/database/entities/declaration-material-check.entity';
import { DeclarationMaterialCheckItemEntity } from '../../infrastructure/database/entities/declaration-material-check-item.entity';
import { EnterpriseAccountRecordEntity } from '../../infrastructure/database/entities/enterprise-account-record.entity';
import { EnterpriseCertificateRecordEntity } from '../../infrastructure/database/entities/enterprise-certificate-record.entity';
import { EnterpriseContactEntity } from '../../infrastructure/database/entities/enterprise-contact.entity';
import { EnterpriseContractRecordEntity } from '../../infrastructure/database/entities/enterprise-contract-record.entity';
import { EnterpriseDocumentRecordEntity } from '../../infrastructure/database/entities/enterprise-document-record.entity';
import { EnterpriseEmployeeRecordEntity } from '../../infrastructure/database/entities/enterprise-employee-record.entity';
import { EnterpriseBasicInfoEntity } from '../../infrastructure/database/entities/enterprise-basic-info.entity';
import { EnterpriseEntity } from '../../infrastructure/database/entities/enterprise.entity';
import { EnterpriseFinanceRecordEntity } from '../../infrastructure/database/entities/enterprise-finance-record.entity';
import { EnterpriseMaterialEntity } from '../../infrastructure/database/entities/enterprise-material.entity';
import { EnterpriseMaterialParseErrorEntity } from '../../infrastructure/database/entities/enterprise-material-parse-error.entity';
import { EnterpriseOwnerEntity } from '../../infrastructure/database/entities/enterprise-owner.entity';
import { EnterprisePersonEntity } from '../../infrastructure/database/entities/enterprise-person.entity';
import { EnterprisePhotoRecordEntity } from '../../infrastructure/database/entities/enterprise-photo-record.entity';
import { EnterpriseProfileStatEntity } from '../../infrastructure/database/entities/enterprise-profile-stat.entity';
import { EnterpriseProfileStatItemEntity } from '../../infrastructure/database/entities/enterprise-profile-stat-item.entity';
import { EnterprisePropertyRecordEntity } from '../../infrastructure/database/entities/enterprise-property-record.entity';
import { EnterpriseTeacherEntity } from '../../infrastructure/database/entities/enterprise-teacher.entity';
import { EnterpriseUserEntity } from '../../infrastructure/database/entities/enterprise-user.entity';
import { GaoxinBookDraftEntity } from '../../infrastructure/database/entities/gaoxin-book-draft.entity';
import { PolicyProjectEntity } from '../../infrastructure/database/entities/policy-project.entity';
import { PolicyCollectNotificationEntity } from '../../infrastructure/database/entities/policy-collect-notification.entity';
import { ProjectMaterialRequirementEntity } from '../../infrastructure/database/entities/project-material-requirement.entity';
import { ProjectMaterialRequirementItemEntity } from '../../infrastructure/database/entities/project-material-requirement-item.entity';
import { RegionEntity } from '../../infrastructure/database/entities/region.entity';
import { RegionPolicyFileEntity } from '../../infrastructure/database/entities/region-policy-file.entity';
import { UserRoleEntity } from '../../infrastructure/database/entities/user-role.entity';
import { UserRepository } from '../../infrastructure/database/repositories/user.repository';
import { AiService } from '../ai/ai.service';
import { EnterpriseProfileService } from '../enterprise/profile/profile.service';
import { ApproveClientAiDraftsDto, AdoptClientGaoxinDocumentPackageDto, BindCompanyDto, ClientProjectMaterialCheckDto, ClientDeclarationFlowActionDto, CreateClientIpRecognitionTaskDto, CreateClientProductServiceGenerationDto, CreateClientResearchAutoMatchDto, CreateClientResearchGenerationDto, CreateClientTransformationGenerationDto, SaveClientGaoxinBookDraftDto, SaveClientEnterpriseBasicProfileDto, SaveClientEnterpriseContactDto, SaveClientEnterpriseRecordDto, SaveClientEnterpriseShareholderDto, SwitchCurrentCompanyDto, UpdateClientAiDraftDto, UpdateClientEnterpriseProfileDto, UpdateClientMeDto } from './dto';
type ClientCompanyItem = {
    creditCode: null | string;
    id: string;
    industry: null | string;
    isCurrent: boolean;
    isDefault: boolean;
    name: string;
    profileStatus: string;
    roleName: string;
    shortName: null | string;
    status: 0 | 1;
};
type ClientEnterpriseShareholder = {
    citizen_type: null | number;
    id: string;
    idcard: null | string;
    invest_money: null | number;
    xname: null | string;
};
type ClientEnterpriseBasicProfile = {
    company_address: null | string;
    company_name: null | string;
    companyIntro: null | string;
    contacts_email: null | string;
    contacts_fax: null | string;
    contacts_idcard: null | string;
    contacts_mobile: null | string;
    contacts_name: null | string;
    contacts_phone: null | string;
    is_invest: 0 | 1 | null;
    is_ipo: 0 | 1 | null;
    js_areas: null | string;
    le_person_idcard: null | string;
    le_person_name: null | string;
    le_person_phone: null | string;
    listedCode: null | string;
    main_areas: string[];
    register_capital: null | number;
    register_date: null | string;
    register_type: null | string;
    shareholders: ClientEnterpriseShareholder[];
    tax_id: null | string;
    vcAmount: null | number;
    zip_code: null | string;
};
type EmployeeImportError = {
    fieldName: null | string;
    message: string;
    rawValue?: null | string;
    rowNumber: number;
    sheetName?: null | string;
    suggestion?: null | string;
};
type EmployeeImportSummary = {
    createCount?: number;
    employeeCount: number;
    errorCount: number;
    importableCount?: number;
    skippedCount?: number;
    status: 'invalid' | 'partial' | 'valid';
    updateCount?: number;
};
type EmployeeImportPayload = {
    annual_work_days: null | number;
    department: null | string;
    education_file: null | string;
    entry_date: null | string;
    id_card: null | string;
    is_active: null | number;
    is_kjyf: null | number;
    labor_contract_file: null | string;
    position: null | string;
    rd_projects: null | string;
    remark: null | string;
    social_security_file: null | string;
    title_file: null | string;
    yg_files: null | string;
    yg_lx: null | number;
    yg_lxgg: null | number;
    yg_name: string;
    yg_nl: null | number;
    yg_qr: null | number;
    yg_sex: null | number;
    yg_wj: null | number;
    yg_xl: null | number;
    yg_zc: null | number;
};
type EmployeeImportPreviewRow = {
    action: 'create' | 'error' | 'skip' | 'update';
    data: EmployeeImportPayload;
    errors: EmployeeImportError[];
    importable: boolean;
    key: string;
    matchedEmployeeId: null | string;
    rowNumber: number;
    sheetName: string;
};
type EmployeeImportPreviewSummary = {
    createCount: number;
    errorCount: number;
    importableCount: number;
    readCount: number;
    skippedCount: number;
    status: 'invalid' | 'partial' | 'valid';
    updateCount: number;
};
type EmployeeImportPreviewResult = {
    materialId: string;
    rows: EmployeeImportPreviewRow[];
    source: {
        companyName: null | string;
        creditCode: null | string;
        fileName: string;
        fileType: 'excel' | 'pdf' | 'unknown';
        queryPeriod: null | string;
        recognitionMode: 'excel' | 'pdf_text' | 'vision' | 'unknown';
    };
    summary: EmployeeImportPreviewSummary;
};
type StoredUploadFile = {
    filename: string;
    originalname: string;
    path?: string;
    size: number;
};
type ClientAiDraftItem = {
    approvedRecordId: null | string;
    createTime: string;
    draftPayload: Record<string, unknown>;
    draftType: string;
    id: string;
    reviewedAt: null | string;
    reviewedBy: null | string;
    sourceIds: string[];
    status: string;
    taskId: null | string;
    updateTime: string;
};
type ClientAiTaskItem = {
    createTime: string;
    drafts?: ClientAiDraftItem[];
    errorMessage: null | string;
    finishedAt: null | string;
    id: string;
    inputSnapshot: Record<string, unknown>;
    result: ClientAiTaskResultItem | null;
    resultId: null | string;
    scene: string;
    status: string;
    updateTime: string;
};
type ClientAiTaskResultItem = {
    confidence: null | string;
    id: string;
    scene: string;
    status: string;
    structuredResult: Record<string, unknown>;
    summary: null | string;
};
type ClientPropertyEvidenceNode = {
    id: string;
    name: string;
    number: null | string;
};
type ClientPropertyEvidenceChain = {
    gaps: string[];
    id: string;
    ip: ClientPropertyEvidenceNode[];
    name: string;
    number: null | string;
    ps: ClientPropertyEvidenceNode[];
    transformation: ClientPropertyEvidenceNode[];
};
type ClientPropertyEvidenceChecklistItem = {
    detail: string;
    key: string;
    label: string;
    status: 'missing' | 'passed' | 'warning';
};
type ClientPropertyEvidenceSummary = {
    chains: ClientPropertyEvidenceChain[];
    generatedAt: string;
    gaps: string[];
    checklist: ClientPropertyEvidenceChecklistItem[];
    stats: {
        completeRdChains: number;
        gapTotal: number;
        intellectualPropertyTotal: number;
        ipUsedInChain: number;
        psTotal: number;
        psWithIp: number;
        psWithRd: number;
        rdTotal: number;
        rdWithIp: number;
        readinessPercent: number;
        transformationTotal: number;
        transformationWithIp: number;
    };
};
type ClientPropertyEvidenceRepairResult = {
    changedRecords: number;
    repairedAt: string;
    scannedRecords: number;
};
type ClientPropertyAiReadiness = {
    ai: {
        configured: boolean;
        enabled: boolean;
        message: string;
    };
    generatedAt: string;
    mode: 'ai_only' | 'fallback_only';
};
type ClientPolicyFileItem = {
    applicationLevel: null | string;
    conditionText: null | string;
    content: null | string;
    createTime: string;
    endDate: null | string;
    fileName: null | string;
    fileUrl: null | string;
    id: string;
    materialText: null | string;
    officialFileUrl: null | string;
    ownerName: string;
    ownerUserId: string;
    projectId: string;
    projectName: string;
    regionId: null | string;
    regionName: string;
    remark: null | string;
    startDate: null | string;
    status: string;
    subsidyAmountMax: null | string;
    subsidyAmountMin: null | string;
    subsidyText: null | string;
    targetObjects: null | string;
    templateFileId: null | string;
    templateFileName: null | string;
    title: string;
    updateTime: string;
};
type ClientDeclareProjectItem = {
    applicableObjects: null | string;
    basicDescription: null | string;
    canCreateDeclaration: boolean;
    existingDeclaration: ExistingClientDeclarationSummary | null;
    id: string;
    matchedPolicies: ClientPolicyFileItem[];
    matchedPolicyCount: number;
    name: string;
    nearestDeadline: null | string;
    policyType: null | string;
    regionNames: string[];
    scheme: null | ResolvedDeclarationScheme;
    subsidyText: null | string;
};
type ExistingClientDeclarationSummary = {
    declarationNo: string;
    id: string;
    regionId: null | string;
    regionName: null | string;
    status: string;
    updateTime: string;
};
type DeclarationCapabilities = {
    exportPackage: boolean;
    gaoxinScore: boolean;
    score: boolean;
};
type ResolvedFlowNodeTimeRule = {
    endDate?: string;
    endDay?: number;
    endMonth?: number;
    endOffsetDays?: number;
    maxHandleDays?: number;
    mode?: 'always' | 'annual_window' | 'date_range' | 'relative_days';
    startDate?: string;
    startDay?: number;
    startMonth?: number;
    startOffsetDays?: number;
};
type ResolvedFlowNodeYearScope = {
    mode?: 'current' | 'previous' | 'recent_years' | 'specified';
    recentYears?: number;
    specifiedYear?: number;
};
type ResolvedFlowNode = {
    code?: string;
    description?: string;
    name?: string;
    qualificationPresetIds?: string[];
    qualificationSnapshots?: Array<{
        name?: string;
        rules?: Record<string, unknown>;
    }>;
    role?: string;
    timeRule?: ResolvedFlowNodeTimeRule;
    type?: string;
    yearScope?: ResolvedFlowNodeYearScope;
};
type FlowNodeQualification = {
    missing: string[];
    presetNames: string[];
    status: 'eligible' | 'ineligible';
};
type ResolvedDeclarationScheme = {
    capabilities: DeclarationCapabilities;
    flowTemplate: {
        nodes?: ResolvedFlowNode[];
    };
    id: string;
    materialRules: unknown;
    qualification: {
        missing: string[];
        status: 'eligible' | 'ineligible';
    };
    qualificationRules: unknown;
    regionId: null | string;
    schemeName: string;
    scoreRules: unknown;
    version: string;
};
type SchemeScoreItem = {
    label: string;
    maxScore: number;
    score: number;
    source: string;
    value: number;
};
type SchemeScoreResult = {
    items: SchemeScoreItem[];
    passScore: number;
    passed: boolean;
    schemeId: string;
    schemeVersion: string;
    totalScore: number;
};
type ClientProjectReadiness = {
    canCreate: boolean;
    conditionTexts: string[];
    materialTexts: string[];
    matchedPolicyFileIds: string[];
    missingMaterials: Array<{
        code: string;
        name: string;
        required: boolean;
        sourceModule: string;
    }>;
    missingRequiredFields: string[];
    score: number;
    status: 'needs_profile' | 'ready';
};
type MaterialRequirementItemCheck = {
    attachmentMissing: boolean;
    checkStatus: 'missing' | 'partial' | 'passed';
    itemName: string;
    matchedCount: number;
    matchedRecordIds: string[];
    missingFields: string[];
    moduleKey: string;
    relationSummary?: Record<string, string[]>;
    requirementItemId: string | null;
    requiredCount: number;
    scoreWeight: number;
    score: number;
    suggestion: string | null;
    tabKey: string;
};
type ClientProjectMaterialReadiness = {
    checkId: string;
    checkedAt: string;
    checkStatus: 'missing' | 'partial' | 'passed';
    enterpriseId: string;
    items: MaterialRequirementItemCheck[];
    missingItems: number;
    passedItems: number;
    projectId: string;
    projectName: string;
    readinessScore: number;
    requirementId: string;
    requirementName: string;
    riskLevel: 'high' | 'low' | 'medium';
    totalItems: number;
    version: string;
};
type GaoxinScoreSuggestion = {
    moduleKey: string;
    tabKey: string;
    text: string;
};
type GaoxinScoreSubItem = {
    basis: string;
    expertReviewRequired: boolean;
    grade: string;
    key: string;
    label: string;
    maxScore: number;
    score: number;
    scoreRange: string;
};
type GaoxinScoreCategory = {
    deductions: string[];
    evidence: string[];
    evidenceChain: {
        complete: boolean;
        missing: string[];
        summary: string;
    };
    key: 'achievement' | 'growth' | 'ip' | 'rdManagement';
    label: string;
    maxScore: number;
    missingEvidenceCount: number;
    riskLevel: 'high' | 'low' | 'medium';
    ruleItems: string[];
    score: number;
    subItems: GaoxinScoreSubItem[];
    suggestions: GaoxinScoreSuggestion[];
};
type GaoxinScoreResult = {
    calculatedAt: string;
    categories: GaoxinScoreCategory[];
    passScore: number;
    passed: boolean;
    riskLevel: 'high' | 'low' | 'medium';
    ruleVersion: string;
    sourceCounts: Record<string, number>;
    summary: string;
    totalScore: number;
};
type GaoxinBookField = {
    editable: boolean;
    key: string;
    label: string;
    moduleKey?: string;
    source: 'enterprise_profile' | 'supplemental';
    tabKey?: string;
    value: null | string;
};
type GaoxinBookRecord = {
    fields: GaoxinBookField[];
    id: string;
    title: string;
};
type GaoxinBookSection = {
    description: string;
    fields: GaoxinBookField[];
    key: string;
    records: GaoxinBookRecord[];
    title: string;
};
type GaoxinBookDraftResult = {
    completionRate: number;
    declarationId: string;
    draftId: string;
    generatedAt: string;
    projectId: string;
    projectName: string;
    sections: GaoxinBookSection[];
    status: string;
    supplemental: Record<string, string>;
};
type GaoxinExportReadinessIssue = {
    actionText: string;
    blockingExport: boolean;
    description: string;
    key: string;
    level: 'error' | 'info' | 'warning';
    moduleKey?: string;
    source: 'book' | 'enterprise_profile' | 'evidence_chain' | 'material' | 'score';
    tabKey?: string;
    title: string;
};
type GaoxinExportReadinessResult = {
    bookCompletionRate: null | number;
    canExport: boolean;
    declarationId: string;
    generatedAt: string;
    gaoxinScore: null | number;
    hasGaoxinContent: boolean;
    issueCounts: Record<'error' | 'info' | 'warning', number>;
    issues: GaoxinExportReadinessIssue[];
    materialReadinessScore: number;
    projectId: string;
    projectName: string;
    riskLevel: 'high' | 'low' | 'medium';
    status: 'high_risk' | 'needs_completion' | 'ready';
    summary: string;
};
type GaoxinAiDiagnosisAction = {
    actionText: string;
    description: string;
    key: string;
    moduleKey?: string;
    priority: 'high' | 'low' | 'medium';
    tabKey?: string;
    title: string;
};
type GaoxinAiDiagnosisResult = {
    adapterError?: string;
    adapterStatus: 'fallback_after_error' | 'fallback_not_configured' | 'success';
    advantages: string[];
    aiModel?: string;
    aiTaskId?: string;
    bookCompletionRate?: number;
    conclusion: 'can_try' | 'not_ready' | 'recommended';
    generatedAt: string;
    materialReadinessScore: number;
    mode: 'ai' | 'rule';
    nextSteps: string[];
    priorityActions: GaoxinAiDiagnosisAction[];
    projectId: string;
    projectName: string;
    riskLevel: 'high' | 'low' | 'medium';
    risks: string[];
    scoreGap: number;
    summary: string;
    totalScore: number;
};
type ClientDeclarationItem = {
    activeNodeNames: string[];
    capabilities: DeclarationCapabilities;
    companyId: string;
    currentNodeName: null | string;
    deadline: null | string;
    declarationNo: string;
    id: string;
    missingMaterialCount: number;
    policyType: null | string;
    progress: number;
    projectId: string;
    projectName: string;
    rejectedReason: null | string;
    regionId: null | string;
    regionName: null | string;
    schemeId: null | string;
    schemeVersion: null | string;
    status: string;
    submitTime: null | string;
    updateTime: string;
};
type ClientDeclarationFlowEvent = {
    description: string;
    nodeName: string;
    occurredAt: string;
    status: 'completed' | 'current' | 'pending' | 'rejected';
    title: string;
    type: 'audit' | 'material_snapshot' | 'replenishment' | 'submit';
};
type ClientDeclarationFlowNode = {
    description: string;
    nodeName: string;
    order: number;
    qualification: FlowNodeQualification;
    status: 'completed' | 'current' | 'pending' | 'rejected' | 'waiting';
    time: null | string;
    timeNodeDescription: string;
    timeRuleDescription: string;
};
type ClientDeclarationMaterialSnapshotItem = {
    attachmentMissing: boolean;
    checkStatus: 'missing' | 'partial' | 'passed';
    itemName: string;
    matchedCount: number;
    matchedRecordIds: string[];
    missingFields: string[];
    moduleKey: string;
    moduleName: string;
    relationSummary: Record<string, string[]>;
    requiredCount: number;
    suggestion: null | string;
    tabKey: string;
    tabName: string;
};
type ClientDeclarationReplenishment = {
    reason: string;
    requestedAt: string;
    status: 'pending' | 'resolved';
};
type ClientDeclarationFlow = {
    auditNodes: ClientDeclarationFlowNode[];
    events: ClientDeclarationFlowEvent[];
    materialSnapshot: {
        checkedAt: null | string;
        checkId: null | string;
        items: ClientDeclarationMaterialSnapshotItem[];
        readinessScore: number;
        source: 'declaration_snapshot' | 'latest_check';
    };
    replenishment: null | ClientDeclarationReplenishment;
    submitRecord: null | {
        declarationNo: string;
        nodeName: string;
        submitTime: string;
    };
};
type ClientDeclarationDetail = ClientDeclarationItem & {
    appliedScheme: null | {
        id: string;
        schemeName: string;
        version: string;
    };
    flow: ClientDeclarationFlow;
    matchedScheme: null | {
        id: string;
        qualificationStatus: 'eligible' | 'ineligible';
        regionId: null | string;
        regionName: string;
        schemeName: string;
        version: string;
    };
    qualification: {
        missing: string[];
        status: 'eligible' | 'ineligible';
    } | null;
};
type EnterpriseProfileModuleKey = 'account' | 'basic' | 'certificate' | 'contract' | 'document' | 'employee' | 'finance' | 'photo' | 'property';
type HighTechProfileGap = {
    actionText: string;
    blocking: boolean;
    description: string;
    itemName: string;
    moduleKey: EnterpriseProfileModuleKey;
    tabKey: string;
};
type HighTechProfileReadiness = {
    gaps: HighTechProfileGap[];
    readyItems: number;
    readinessRate: number;
    status: 'high_risk' | 'needs_completion' | 'ready';
    summary: string;
    totalItems: number;
};
type GaoxinDocumentPackageDraft = {
    content: string;
    fileClass: number;
    key: string;
    missingEvidence: string[];
    recommended: boolean;
    scoreItem: string;
    scoreMax: number;
    title: string;
};
type GaoxinDocumentPackageResult = {
    drafts: GaoxinDocumentPackageDraft[];
    generatedAt: string;
    profileSummary: {
        documentCount: number;
        enterpriseName: string;
        financeYearCount: number;
        rdCount: number;
        researchEmployeeCount: number;
        totalEmployeeCount: number;
        transformationCount: number;
    };
    scoreRules: Array<{
        description: string;
        maxScore: number;
        title: string;
    }>;
    summary: string;
};
export declare class ClientService {
    private readonly aiDraftRepo;
    private readonly aiResultRepo;
    private readonly aiTaskRepo;
    private readonly aiService;
    private readonly enterpriseAccountRecordRepo;
    private readonly clientDeclarationRepo;
    private readonly declarationSchemeRepo;
    private readonly declarationPresetRepo;
    private readonly declarationMaterialCheckRepo;
    private readonly declarationMaterialCheckItemRepo;
    private readonly enterpriseCertificateRecordRepo;
    private readonly clientUserProfileRepo;
    private readonly enterpriseContactRepo;
    private readonly enterpriseContractRecordRepo;
    private readonly enterpriseDocumentRecordRepo;
    private readonly enterpriseEmployeeRecordRepo;
    private readonly enterpriseBasicInfoRepo;
    private readonly enterpriseRepo;
    private readonly enterpriseFinanceRecordRepo;
    private readonly enterpriseMaterialRepo;
    private readonly enterpriseMaterialParseErrorRepo;
    private readonly enterpriseOwnerRepo;
    private readonly enterprisePersonRepo;
    private readonly enterprisePhotoRecordRepo;
    private readonly enterpriseProfileStatRepo;
    private readonly enterpriseProfileStatItemRepo;
    private readonly enterprisePropertyRecordRepo;
    private readonly gaoxinBookDraftRepo;
    private readonly enterpriseTeacherRepo;
    private readonly enterpriseUserRepo;
    private readonly policyProjectRepo;
    private readonly policyCollectNotificationRepo;
    private readonly projectMaterialRequirementRepo;
    private readonly projectMaterialRequirementItemRepo;
    private readonly regionRepo;
    private readonly regionPolicyFileRepo;
    private readonly userRoleRepo;
    private readonly userRepository;
    private readonly enterpriseProfileService;
    private readonly iamCompanyScope;
    constructor(aiDraftRepo: Repository<AiDraftEntity>, aiResultRepo: Repository<AiResultEntity>, aiTaskRepo: Repository<AiTaskEntity>, aiService: AiService, enterpriseAccountRecordRepo: Repository<EnterpriseAccountRecordEntity>, clientDeclarationRepo: Repository<ClientDeclarationEntity>, declarationSchemeRepo: Repository<DeclarationSchemeEntity>, declarationPresetRepo: Repository<DeclarationPresetEntity>, declarationMaterialCheckRepo: Repository<DeclarationMaterialCheckEntity>, declarationMaterialCheckItemRepo: Repository<DeclarationMaterialCheckItemEntity>, enterpriseCertificateRecordRepo: Repository<EnterpriseCertificateRecordEntity>, clientUserProfileRepo: Repository<ClientUserProfileEntity>, enterpriseContactRepo: Repository<EnterpriseContactEntity>, enterpriseContractRecordRepo: Repository<EnterpriseContractRecordEntity>, enterpriseDocumentRecordRepo: Repository<EnterpriseDocumentRecordEntity>, enterpriseEmployeeRecordRepo: Repository<EnterpriseEmployeeRecordEntity>, enterpriseBasicInfoRepo: Repository<EnterpriseBasicInfoEntity>, enterpriseRepo: Repository<EnterpriseEntity>, enterpriseFinanceRecordRepo: Repository<EnterpriseFinanceRecordEntity>, enterpriseMaterialRepo: Repository<EnterpriseMaterialEntity>, enterpriseMaterialParseErrorRepo: Repository<EnterpriseMaterialParseErrorEntity>, enterpriseOwnerRepo: Repository<EnterpriseOwnerEntity>, enterprisePersonRepo: Repository<EnterprisePersonEntity>, enterprisePhotoRecordRepo: Repository<EnterprisePhotoRecordEntity>, enterpriseProfileStatRepo: Repository<EnterpriseProfileStatEntity>, enterpriseProfileStatItemRepo: Repository<EnterpriseProfileStatItemEntity>, enterprisePropertyRecordRepo: Repository<EnterprisePropertyRecordEntity>, gaoxinBookDraftRepo: Repository<GaoxinBookDraftEntity>, enterpriseTeacherRepo: Repository<EnterpriseTeacherEntity>, enterpriseUserRepo: Repository<EnterpriseUserEntity>, policyProjectRepo: Repository<PolicyProjectEntity>, policyCollectNotificationRepo: Repository<PolicyCollectNotificationEntity>, projectMaterialRequirementRepo: Repository<ProjectMaterialRequirementEntity>, projectMaterialRequirementItemRepo: Repository<ProjectMaterialRequirementItemEntity>, regionRepo: Repository<RegionEntity>, regionPolicyFileRepo: Repository<RegionPolicyFileEntity>, userRoleRepo: Repository<UserRoleEntity>, userRepository: UserRepository, enterpriseProfileService: EnterpriseProfileService, iamCompanyScope: IamCompanyScopeService);
    getClientMe(userId: number): Promise<Record<string, unknown>>;
    updateClientMe(userId: number, input: UpdateClientMeDto): Promise<Record<string, unknown>>;
    getClientCompanies(userId: number): Promise<ClientCompanyItem[]>;
    getCurrentClientCompany(userId: number): Promise<ClientCompanyItem | null>;
    switchCurrentClientCompany(user: CurrentUser, input: SwitchCurrentCompanyDto): Promise<ClientCompanyItem>;
    bindClientCompany(userId: number, input: BindCompanyDto): Promise<ClientCompanyItem>;
    getClientEnterpriseProfile(userId: number): Promise<{
        address: null | string;
        city: null | string;
        contactEmail: null | string;
        contactName: null | string;
        contactPhone: null | string;
        createTime: string;
        creditCode: string;
        declarationProjects: string[];
        district: null | string;
        enterpriseType: null | string;
        id: string;
        industry: null | string;
        legalPerson: null | string;
        name: string;
        profileStatus: string;
        province: null | string;
        remark: null | string;
        shortName: null | string;
        source: null | string;
        status: number;
        updateTime: string;
    }>;
    updateClientEnterpriseProfile(userId: number, input: UpdateClientEnterpriseProfileDto): Promise<{
        address: null | string;
        city: null | string;
        contactEmail: null | string;
        contactName: null | string;
        contactPhone: null | string;
        createTime: string;
        creditCode: string;
        declarationProjects: string[];
        district: null | string;
        enterpriseType: null | string;
        id: string;
        industry: null | string;
        legalPerson: null | string;
        name: string;
        profileStatus: string;
        province: null | string;
        remark: null | string;
        shortName: null | string;
        source: null | string;
        status: number;
        updateTime: string;
    }>;
    getClientEnterpriseBasicProfile(userId: number): Promise<ClientEnterpriseBasicProfile>;
    updateClientEnterpriseBasicProfile(userId: number, input: SaveClientEnterpriseBasicProfileDto): Promise<ClientEnterpriseBasicProfile>;
    listClientEnterpriseShareholders(userId: number): Promise<ClientEnterpriseShareholder[]>;
    createClientEnterpriseShareholder(userId: number, input: SaveClientEnterpriseShareholderDto): Promise<ClientEnterpriseShareholder>;
    updateClientEnterpriseShareholder(userId: number, id: string, input: SaveClientEnterpriseShareholderDto): Promise<ClientEnterpriseShareholder>;
    deleteClientEnterpriseShareholder(userId: number, id: string): Promise<void>;
    getClientEnterpriseContacts(userId: number): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }[]>;
    createClientEnterpriseContact(userId: number, input: SaveClientEnterpriseContactDto): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }>;
    updateClientEnterpriseContact(userId: number, id: string, input: SaveClientEnterpriseContactDto): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }>;
    getClientMaterialTemplates(): {
        description: string;
        fileName: string;
        id: string;
        materialType: string;
        name: string;
        required: boolean;
        updateTime: string;
        version: string;
    }[];
    downloadClientMaterialTemplate(id: string, response: Response): Promise<void>;
    uploadClientMaterial(userId: number, templateId: string, file: StoredUploadFile, request?: Request): Promise<{
        errorCount: number;
        fileName: string | null;
        filePath: string | null;
        id: string;
        importSummary: Record<string, unknown> | null;
        materialType: string | null;
        remark: string | null;
        status: string;
        templateId: string | null;
        templateName: string | null;
        uploadTime: string;
        url: string | null;
    }>;
    downloadEnterpriseMaterialTemplate(id: string, response: Response): Promise<void>;
    getEnterpriseMaterialTemplates(): {
        description: string;
        fileName: string;
        id: string;
        materialType: string;
        name: string;
        required: boolean;
        updateTime: string;
        version: string;
    }[];
    uploadEnterpriseMaterial(enterpriseId: string, templateId: string, file: StoredUploadFile, request?: Request): Promise<{
        errorCount: number;
        fileName: string | null;
        filePath: string | null;
        id: string;
        importSummary: Record<string, unknown> | null;
        materialType: string | null;
        remark: string | null;
        status: string;
        templateId: string | null;
        templateName: string | null;
        uploadTime: string;
        url: string | null;
    }>;
    getEnterpriseMaterials(enterpriseId: string, request?: Request): Promise<{
        errorCount: number;
        fileName: string | null;
        filePath: string | null;
        id: string;
        importSummary: Record<string, unknown> | null;
        materialType: string | null;
        remark: string | null;
        status: string;
        templateId: string | null;
        templateName: string | null;
        uploadTime: string;
        url: string | null;
    }[]>;
    previewClientEmployeeImport(userId: number, file: StoredUploadFile): Promise<EmployeeImportPreviewResult>;
    previewEnterpriseEmployeeImport(enterpriseId: string, file: StoredUploadFile): Promise<EmployeeImportPreviewResult>;
    confirmClientEmployeeImport(userId: number, input: {
        materialId?: string;
        skippedKeys?: string[];
    }): Promise<{
        materialId: string;
        summary: EmployeeImportSummary;
    }>;
    confirmEnterpriseEmployeeImport(enterpriseId: string, input: {
        materialId?: string;
        skippedKeys?: string[];
    }): Promise<{
        materialId: string;
        summary: EmployeeImportSummary;
    }>;
    uploadClientFinanceAiParseFiles(userId: number, files: StoredUploadFile[], request?: Request): Promise<{
        drafts: ClientAiDraftItem[];
        taskId: string;
        total: number;
    }>;
    uploadEnterpriseFinanceAiParseFiles(enterpriseId: string, operatorId: string, files: StoredUploadFile[], request?: Request): Promise<{
        drafts: ClientAiDraftItem[];
        taskId: string;
        total: number;
    }>;
    private mergeFinanceAiParseDraftInputs;
    listClientFinanceAiParseDrafts(userId: number, request?: Request): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    listEnterpriseFinanceAiParseDrafts(enterpriseId: string, request?: Request): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    updateEnterpriseFinanceAiParseDraft(enterpriseId: string, id: string, input: UpdateClientAiDraftDto, request?: Request): Promise<ClientAiDraftItem>;
    rejectEnterpriseFinanceAiParseDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryEnterpriseFinanceAiParseDrafts(enterpriseId: string, input: ApproveClientAiDraftsDto, request?: Request): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: ClientAiDraftItem[];
        total: number;
    }>;
    deleteEnterpriseFinanceAiParseDraft(enterpriseId: string, id: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    deleteEnterpriseWorkspaceAiTask(enterpriseId: string, id: string): Promise<{
        taskId: string;
        success: boolean;
    }>;
    rejectClientFinanceAiParseDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteClientFinanceAiParseDraft(userId: number, id: string): Promise<{
        id: string;
        success: boolean;
    }>;
    approveClientFinanceAiParseDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordIds: string[];
        }[];
        total: number;
    }>;
    approveEnterpriseFinanceAiParseDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordIds: string[];
        }[];
        total: number;
    }>;
    uploadClientIpRecognitionPdfs(userId: number, files: StoredUploadFile[], request?: Request): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    uploadEnterpriseIpRecognitionPdfs(enterpriseId: string, operatorId: string, files: StoredUploadFile[], request?: Request): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    private runEnterpriseIpRecognitionTask;
    getClientIpRecognitionTask(userId: number, taskId: string): Promise<ClientAiTaskItem>;
    getClientPropertyGenerationTask(userId: number, taskId: string, scene: 'product_service_generation' | 'research_generation' | 'transformation_generation'): Promise<ClientAiTaskItem>;
    private getClientPropertyAiTaskByScene;
    listClientPropertyAiTasks(userId: number): Promise<{
        items: {
            drafts: ClientAiDraftItem[];
            createTime: string;
            errorMessage: null | string;
            finishedAt: null | string;
            id: string;
            inputSnapshot: Record<string, unknown>;
            result: ClientAiTaskResultItem | null;
            resultId: null | string;
            scene: string;
            status: string;
            updateTime: string;
        }[];
        total: number;
    }>;
    listEnterpriseWorkspaceAiTasks(enterpriseId: string): Promise<{
        items: ClientAiTaskItem[];
        total: number;
    }>;
    listClientIpRecognitionDrafts(userId: number, request?: Request): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    listEnterpriseIpRecognitionDrafts(enterpriseId: string, request?: Request): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    createClientIpRecognitionTask(userId: number, input: CreateClientIpRecognitionTaskDto, request?: Request): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: ClientAiDraftItem[];
        taskId: string;
        total: number;
    } | {
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    retryClientIpRecognitionDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: ClientAiDraftItem[];
        taskId: string;
        total: number;
    }>;
    retryEnterpriseIpRecognitionDrafts(enterpriseId: string, operatorId: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: ClientAiDraftItem[];
        taskId: string;
        total: number;
    }>;
    updateClientIpRecognitionDraft(userId: number, id: string, input: UpdateClientAiDraftDto, request?: Request): Promise<ClientAiDraftItem>;
    updateEnterpriseIpRecognitionDraft(enterpriseId: string, id: string, input: UpdateClientAiDraftDto, request?: Request): Promise<ClientAiDraftItem>;
    rejectClientIpRecognitionDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    rejectEnterpriseIpRecognitionDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteClientIpRecognitionDraft(userId: number, id: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    deleteEnterpriseIpRecognitionDraft(enterpriseId: string, id: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    clearEnterprisePropertyResearchDrafts(enterpriseId: string): Promise<number>;
    approveClientIpRecognitionDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    approveEnterpriseIpRecognitionDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    listClientTransformationGenerationSources(userId: number): Promise<{
        items: {
            authorizeDate: string | null;
            hasTransformation: boolean;
            id: string;
            ipCode: string | null;
            ipLevel: string | null;
            name: string | null;
            number: string | null;
            rightHolder: string | null;
            type: number | null;
        }[];
        total: number;
    }>;
    getClientPropertyEvidenceSummary(userId: number): Promise<ClientPropertyEvidenceSummary>;
    repairClientPropertyEvidenceRelations(userId: number): Promise<ClientPropertyEvidenceRepairResult>;
    getClientPropertyAiReadiness(userId: number): Promise<ClientPropertyAiReadiness>;
    createClientTransformationGenerationTask(userId: number, input: CreateClientTransformationGenerationDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    createEnterpriseTransformationGenerationTask(enterpriseId: string, operatorId: string, input: CreateClientTransformationGenerationDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    private runTransformationGenerationTask;
    listClientTransformationGenerationDrafts(userId: number): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    listEnterpriseTransformationGenerationDrafts(enterpriseId: string): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    updateClientTransformationGenerationDraft(userId: number, id: string, input: UpdateClientAiDraftDto): Promise<ClientAiDraftItem>;
    approveClientTransformationGenerationDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    approveEnterpriseTransformationGenerationDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    rejectClientTransformationGenerationDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteClientTransformationGenerationDraft(userId: number, id: string): Promise<{
        id: string;
        success: boolean;
    }>;
    listClientResearchGenerationSources(userId: number): Promise<{
        items: {
            authorizeDate: string | null;
            hasResearchProject: boolean;
            id: string;
            ipCode: string | null;
            ipLevel: string | null;
            name: string | null;
            number: string | null;
            rightHolder: string | null;
            type: number | null;
        }[];
        total: number;
    }>;
    createClientResearchGenerationTask(userId: number, input: CreateClientResearchGenerationDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    createClientResearchAutoMatchTask(userId: number, input?: CreateClientResearchAutoMatchDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
        warning: string | null;
    }>;
    classifyClientPropertyTechnologyFields(userId: number): Promise<{
        adapterStatus: string;
        items: never[];
        total: number;
        updated: number;
        taskId?: undefined;
    } | {
        adapterStatus: string;
        items: {
            id: string;
            recordType: string;
            confidence: "high" | "low" | "medium";
            field: null | string;
            topLevel: null | string;
        }[];
        taskId: string;
        total: number;
        updated: number;
    }>;
    private resolveHighTechFieldByKeywords;
    private resolveAiHighTechFieldItems;
    previewClientResearchAutoMatch(userId: number, input?: CreateClientResearchAutoMatchDto): Promise<{
        availableIpCount: number;
        blockedReasons: string[];
        candidateCount: number;
        items: {
            category: string;
            ipIds: string[];
            ipNames: string[];
            plannedYear: number;
            technicalField: string;
            transformationIds: string[];
        }[];
        skippedIpCount: number;
        targetCount: number;
    }>;
    createEnterpriseResearchAutoMatchTask(enterpriseId: string, operatorId: string, input?: CreateClientResearchAutoMatchDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
        warning: string | null;
    }>;
    private runResearchGenerationTask;
    private runResearchAutoMatchTask;
    listClientResearchGenerationDrafts(userId: number): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    listEnterpriseResearchGenerationDrafts(enterpriseId: string): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    updateClientResearchGenerationDraft(userId: number, id: string, input: UpdateClientAiDraftDto): Promise<ClientAiDraftItem>;
    approveClientResearchGenerationDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    approveEnterpriseResearchGenerationDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    rejectClientResearchGenerationDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteClientResearchGenerationDraft(userId: number, id: string): Promise<{
        id: string;
        success: boolean;
    }>;
    deleteClientResearchGenerationDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteEnterpriseResearchGenerationDrafts(enterpriseId: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    listClientProductServiceGenerationSources(userId: number): Promise<{
        items: {
            endDate: string | null;
            hasProductService: boolean;
            id: string;
            initDate: string | null;
            name: string | null;
            number: string | null;
            projectType: string | null;
            relatedIpIds: string | null;
            relatedIpLabels: string;
        }[];
        total: number;
    }>;
    createClientProductServiceGenerationTask(userId: number, input: CreateClientProductServiceGenerationDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    createEnterpriseProductServiceGenerationTask(enterpriseId: string, operatorId: string, input: CreateClientProductServiceGenerationDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    private runProductServiceGenerationTask;
    listClientProductServiceGenerationDrafts(userId: number): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    listEnterpriseProductServiceGenerationDrafts(enterpriseId: string): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    updateClientProductServiceGenerationDraft(userId: number, id: string, input: UpdateClientAiDraftDto): Promise<ClientAiDraftItem>;
    duplicateClientProductServiceGenerationDraft(userId: number, id: string): Promise<ClientAiDraftItem>;
    deleteClientProductServiceGenerationDraft(userId: number, id: string): Promise<{
        id: string;
        success: boolean;
    }>;
    rejectClientProductServiceGenerationDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    approveClientProductServiceGenerationDrafts(userId: number, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    approveEnterpriseProductServiceGenerationDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    getClientMaterials(userId: number, request?: Request): Promise<{
        errorCount: number;
        fileName: string | null;
        filePath: string | null;
        id: string;
        importSummary: Record<string, unknown> | null;
        materialType: string | null;
        remark: string | null;
        status: string;
        templateId: string | null;
        templateName: string | null;
        uploadTime: string;
        url: string | null;
    }[]>;
    previewClientEnterpriseMaterial(userId: number, materialId: string, response: Response): Promise<void>;
    previewEnterpriseMaterial(enterpriseId: string, materialId: string, response: Response): Promise<void>;
    getClientMaterialErrors(userId: number, materialId: string): Promise<{
        fieldName: string | null;
        id: string;
        message: string;
        rawValue: string | null;
        rowNumber: number | null;
        sheetName: string | null;
        suggestion: string | null;
    }[]>;
    getClientEmployeeStats(userId: number): Promise<{
        activeCount: number;
        attachmentCount: number;
        education: {};
        researchCount: number;
        researchRatio: number;
        title: {};
        total: number;
    }>;
    exportClientEmployees(userId: number, response: Response): Promise<void>;
    exportEnterpriseEmployees(enterpriseId: string, response: Response): Promise<void>;
    downloadEmployeeImportTemplate(response: Response): Promise<void>;
    downloadClientEmployeeTemplate(response: Response): Promise<void>;
    private importFinanceMaterial;
    private runEnterpriseContractRecognitionTask;
    private buildContractRecognitionDraftPayloadWithAi;
    private shouldUseContractVisionFallback;
    private tryBuildContractRecognitionDraftFromVision;
    private getContractVisionOutputSchema;
    private getContractVisionSystemPrompt;
    private mergeContractVisionResults;
    private normalizeContractVisionRecord;
    private normalizeContractRecognitionVisionResult;
    private buildContractRecognitionDraftPayloadFromSource;
    private normalizeContractRecognitionDraftPayload;
    private resolveContractRecognitionName;
    private normalizeContractRecognitionSourceName;
    private isGenericContractRecognitionName;
    private buildContractRecognitionReviewWarnings;
    private runEnterpriseInvoiceRecognitionTask;
    private buildInvoiceRecognitionDraftPayloadWithAi;
    private buildInvoiceRecognitionDraftPayloadFromSource;
    private getInvoiceRecognitionOutputSchema;
    private getInvoiceRecognitionSystemPrompt;
    private shouldUseInvoiceVisionFallback;
    private tryBuildInvoiceRecognitionDraftFromVision;
    private getInvoiceVisionOutputSchema;
    private mergeInvoiceVisionResults;
    private normalizeInvoiceRecognitionRecord;
    private normalizeInvoiceRecognitionVisionResult;
    private normalizeInvoiceRecognitionDraftPayload;
    private buildInvoiceRecognitionReviewWarnings;
    private applyInvoiceRecognitionContractMatch;
    private validateInvoiceRecognitionDraftForApproval;
    private requireEnterpriseContractRecordForInvoice;
    private rejectEnterpriseRecognitionDrafts;
    private extractInvoiceRecognitionField;
    private extractInvoiceNumberFromFileName;
    private extractInvoiceRecognitionDate;
    private extractInvoiceRecognitionAmount;
    private validateContractRecognitionDraftForApproval;
    private extractContractRecognitionField;
    private extractContractRecognitionDate;
    private extractContractRecognitionAmount;
    private buildIpRecognitionDraftPayload;
    private buildIpRecognitionDraftPayloadWithAi;
    private resolveResearchAutoMatchCandidate;
    private shouldUseIpVisionFallback;
    private tryBuildIpRecognitionDraftFromVision;
    private renderFirstPdfPageToImageDataUrl;
    private renderPdfPagesToImageDataUrls;
    private getIpVisionOutputSchema;
    private getIpVisionSystemPrompt;
    private normalizeIpVisionResult;
    private isNonIpVisionDocument;
    private clearIpRecognitionFieldsForNonIpDocument;
    private resolvePositiveIntegerEnv;
    private resolvePdfToPpmExecutable;
    private findExecutableOnPath;
    private buildIpRecognitionDraftPayloadFromSource;
    private inferIpTypeFromFileName;
    private extractIpRecognitionHints;
    private normalizeIpRecognitionFileName;
    private extractIpCertificateNo;
    private normalizeIpCertificateNo;
    private extractDateNearKeyword;
    private formatRecognizedDate;
    private extractRightHolderFromFileName;
    private extractIpNameFromFileName;
    private normalizeIpRecognitionDraftPayload;
    private resolveIpRecognitionOriginalFileUrl;
    private getFirstJsonStringValue;
    private enrichClientIpDraftItemsWithDuplicateHints;
    private buildIpRecognitionDraftReviewWarnings;
    private applyIpOwnerMatchHint;
    private getIpOwnerMatchStatus;
    private isIpOwnerMatched;
    private getIpOwnerMatchFailureReason;
    private normalizeCompanyNameForMatch;
    private isPlaceholderIpNumber;
    private validateIpDraftForApproval;
    private collectRelatedIpIds;
    private collectRelatedRdIds;
    private syncClientPropertyReverseRelations;
    private reconcileClientPropertyReverseRelationsFromRecord;
    private clearClientPropertyReverseRelationsFromRecord;
    private getClientPropertyReverseRelationRules;
    private appendClientPropertyRelationToRecords;
    private removeClientPropertyRelationFromUnselectedRecords;
    private appendRelationId;
    private getClientPropertyRecordType;
    private getClientPropertyRecordKindByTabKey;
    private getClientPropertyRecordKindByRecordType;
    private getClientPropertyReverseRelationField;
    private buildClientPropertyEvidenceChain;
    private buildClientPropertyEvidenceGaps;
    private buildClientPropertyEvidenceChecklist;
    private toClientPropertyEvidenceNodes;
    private hasClientPropertyEvidenceRdRelation;
    private hasClientPropertyEvidenceIpRelation;
    private hasClientPropertyEvidenceTransformationRelation;
    private hasClientPropertyEvidenceTransformationIpRelation;
    private isClientPropertyIpUsedInEvidenceChain;
    private hasRelationValue;
    private includesRelationId;
    private parseRelationIds;
    private uniqueRelationIds;
    private normalizePropertyName;
    private resolveTargetCount;
    private isForbiddenProductServiceName;
    private applyBusinessModeToPropertyName;
    private resolvePropertyBusinessMode;
    private resolveBusinessModeFromDraft;
    private resolveGeneratedPropertyName;
    private validatePropertyNameUnique;
    private buildTransformationGenerationDraftPayload;
    private buildTransformationGenerationDraftPayloadWithAi;
    private normalizeTransformationGenerationDraftPayload;
    private validateTransformationDraftForApproval;
    private validateTransformationRelationUniqueness;
    private formatIpType;
    private buildResearchGenerationDraftPayload;
    private buildResearchGenerationDraftPayloadWithAi;
    private normalizeResearchGenerationDraftPayload;
    private validateResearchDraftForApproval;
    private validateResearchPeriodBeforeIpDates;
    private parseDateOnlyTime;
    private formatDateOnly;
    private formatIpNamesForMessage;
    private resolveResearchProjectYear;
    private inferResearchTechnicalField;
    private extractResearchProjectTheme;
    private resolveAutoMatchedResearchPeriod;
    private buildResearchAutoMatchGroups;
    private sortResearchAutoMatchGroup;
    private groupResearchAutoMatchIdsByCategory;
    private resolveResearchAutoMatchCategory;
    private describeResearchAutoMatchGroup;
    private resolveResearchAutoMatchPlan;
    private resolveResearchAutoMatchYears;
    private groupResearchRowsForProductService;
    private limitProductServiceGroups;
    private pickProductServiceGroupMergeTarget;
    private resolveProductServiceGroupSimilarity;
    private buildProductServiceGenerationDraftPayload;
    private buildProductServiceGenerationDraftPayloadWithAi;
    private normalizeProductServiceGenerationDraftPayload;
    private validateProductServiceDraftForApproval;
    private enrichClientPropertyDraftItemsWithReviewWarnings;
    private buildClientPropertyDraftReviewWarnings;
    private buildTransformationDraftReviewWarnings;
    private buildResearchDraftReviewWarnings;
    private buildProductServiceDraftReviewWarnings;
    private isTodoLikeText;
    private generateClientPropertyDraftWithAi;
    private canUseClientPropertyAi;
    private resolveClientPropertyAiRecord;
    private removeEmptyAiDraftValues;
    private pickProtectedPayloadFields;
    private resolveErrorMessage;
    private resolveIpRecognitionNote;
    private toShortRecognitionNote;
    private resolveStoredFileAbsolutePath;
    private extractPdfTextFromStoredPath;
    private extractPdfTextWithOptionalParser;
    private extractPdfTextWithToUnicodeMap;
    private extractFlateDecodedPdfStreams;
    private buildPdfToUnicodeMap;
    private decodePdfHexText;
    private decodePdfLiteralText;
    private decodePdfLiteralBytes;
    private createPdfTextResult;
    private extractIpRecognitionHintsFromPdfText;
    private inferIpTypeFromPdfText;
    private normalizeIpCertificateText;
    private extractTextBetweenLabels;
    private extractDateAfterLabel;
    private extractRegistrationDateFromCertificateText;
    private escapeRegExp;
    private normalizeExtractedPdfText;
    private countIpPdfFieldHits;
    private countSocialSecurityPdfFieldHits;
    private isReadablePdfText;
    private inferProductServiceField;
    private resolveProductServiceTechField;
    private normalizeProductServiceField;
    private resolveProductServiceFieldByText;
    private extractProductServiceTokens;
    private collectProductServicePhrases;
    private extractProductServiceKeyword;
    private buildProductServiceNameCandidates;
    private resolveProductServiceNameSuffix;
    private resolveProductServiceAudience;
    private buildProductServiceTechIndex;
    private rejectClientPropertyGenerationDrafts;
    private deleteClientPropertyGenerationDraft;
    private deleteEnterprisePropertyGenerationDrafts;
    uploadEnterpriseContractRecognitionPdfs(enterpriseId: string, operatorId: string, files: StoredUploadFile[]): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listEnterpriseContractRecognitionDrafts(enterpriseId: string): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    approveEnterpriseContractRecognitionDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    updateEnterpriseContractRecognitionDraft(enterpriseId: string, id: string, input: UpdateClientAiDraftDto): Promise<ClientAiDraftItem>;
    rejectEnterpriseContractRecognitionDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryEnterpriseContractRecognitionDrafts(enterpriseId: string, operatorId: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: ClientAiDraftItem[];
        taskId: string;
        total: number;
    }>;
    deleteEnterpriseContractRecognitionDraft(enterpriseId: string, id: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    uploadEnterpriseInvoiceRecognitionPdfs(enterpriseId: string, operatorId: string, files: StoredUploadFile[]): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listEnterpriseInvoiceRecognitionDrafts(enterpriseId: string): Promise<{
        items: ClientAiDraftItem[];
        total: number;
    }>;
    approveEnterpriseInvoiceRecognitionDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
            recordId: string;
        }[];
        total: number;
    }>;
    updateEnterpriseInvoiceRecognitionDraft(enterpriseId: string, id: string, input: UpdateClientAiDraftDto): Promise<ClientAiDraftItem>;
    rejectEnterpriseInvoiceRecognitionDrafts(enterpriseId: string, reviewedBy: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryEnterpriseInvoiceRecognitionDrafts(enterpriseId: string, operatorId: string, input: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: ClientAiDraftItem[];
        taskId: string;
        total: number;
    }>;
    deleteEnterpriseInvoiceRecognitionDraft(enterpriseId: string, id: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    private requireClientAiDraft;
    private parseAiDraftSourceIds;
    private parseDelimitedIds;
    private toClientAiDraftItem;
    private toClientIpRecognitionDraftItem;
    private toClientFinanceAiDraftItem;
    private buildFinanceAiParseDraftPayload;
    private tryBuildFinanceAiDraftFromTextAi;
    private tryBuildFinanceAiDraftFromVision;
    private buildFinanceVisionDataUrl;
    private mergeFinanceVisionResults;
    private normalizeFinanceDocumentType;
    private getFinanceVisionOutputSchema;
    private getFinanceVisionSystemPrompt;
    private normalizeFinanceVisionResult;
    private getFinanceVisionField;
    private readRecordObject;
    private compactRecord;
    private cleanFinanceAiValue;
    private normalizeFinanceFinancialAmounts;
    private countFinanceAiFinancialFields;
    private tryBuildFinanceAiDraftFromPdf;
    private tryBuildFinanceAiDraftFromCsv;
    private tryBuildFinanceAiDraftFromExcel;
    private toFinanceAiFinancialDraft;
    private toFinanceAiTaxAuditDraft;
    private upsertFinanceAiFinancialRecord;
    private upsertFinanceAiTaxAuditRecord;
    private findExistingFinanceFinancialRecord;
    private findExistingFinanceTaxAuditRecord;
    private extractYearFromText;
    private extractFinanceSourceUnit;
    private extractFinanceFinancialDataFromText;
    private extractFinanceAmountNearLabels;
    private isReliableFinanceAmountCandidate;
    private inferFinanceFileClass;
    private inferFinanceTaxCategory;
    private saveClientPropertyAiResult;
    private markClientPropertyAiTaskFailed;
    private resolveDraftsConfidenceLabel;
    private toClientAiTaskItem;
    private toClientAiTaskResultItem;
    private parseFinanceCsv;
    private parseFinanceWorkbook;
    private readFinanceWorkbookRows;
    private parseFinanceWorkbookFromXlsxXml;
    private readXlsxSharedStrings;
    private parseXlsxSheetMatrix;
    private extractXlsxCellText;
    private parseFinanceTableRows;
    private xlsxColumnNameToIndex;
    private decodeXmlText;
    private parseCsvRows;
    private validateFinanceImportRow;
    private upsertFinancialImportRow;
    private upsertTaxAuditImportRow;
    private persistFinanceImportResult;
    private resolveUploadedFileAbsolutePath;
    private assertUploadedFilesBelongToEnterprise;
    private assertStoredMaterialsBelongToEnterprise;
    private checkUploadedFileOwnership;
    private extractCompanyNamesFromOwnershipText;
    private extractUploadedFileOwnershipText;
    private removeRejectedUploadedFiles;
    private getOwnershipSceneLabel;
    private getFinanceImportCell;
    private normalizeFinanceHeader;
    private normalizeFinanceRecordType;
    private normalizeFinanceFileClass;
    private isFinanceAmountLike;
    private isFinancePercentLike;
    private cleanFinanceText;
    private truncateFinanceText;
    private requireExcelRuntime;
    private readEmployeeWorkbook;
    private sanitizeExcelCoreXml;
    private sendEmployeeTemplateWorkbook;
    private importEmployeeMaterial;
    private buildAndPersistEmployeeImportPreview;
    private buildEmployeeImportPreview;
    private importPropertyMaterial;
    private parsePropertyCsv;
    private getImportCell;
    private persistPropertyImportResult;
    private getPropertyImportConfig;
    private parseSocialSecurityEmployeePdf;
    private parseSocialSecurityEmployeePdfText;
    private parseSocialSecurityEmployeePdfWithVision;
    private getSocialSecurityVisionOutputSchema;
    private getSocialSecurityVisionSystemPrompt;
    private extractSocialSecurityPdfPeriod;
    private parseEmployeeWorkbook;
    private isSocialSecurityEmployeeWorksheet;
    private parseSocialSecurityEmployeeWorksheet;
    private findEmployeeHeaderIndex;
    private extractSocialSecurityPeriod;
    private extractExcelRowValues;
    private stringifyExcelCell;
    private validateEmployeeImportRow;
    private upsertEmployeeImportRow;
    private upsertEmployeeImportData;
    private toEmployeeImportPayload;
    private findExistingEmployeeForImport;
    private getEmployeeDuplicateKey;
    private createEmployeeImportPreviewResult;
    private buildEmployeeImportPreviewSource;
    private persistEmployeeImportPreview;
    private persistEmployeeImportResult;
    private getEmployeeImportCell;
    private normalizeEmployeeHeader;
    private normalizeGender;
    private formatEmployeeGender;
    private normalizeEmployeeType;
    private formatEmployeeType;
    private normalizeEducation;
    private formatEmployeeEducation;
    private normalizeJobTitle;
    private formatEmployeeJobTitle;
    private normalizeAgeRange;
    private formatEmployeeAgeRange;
    private normalizeYesNoValue;
    private formatEmployeeYesNo;
    private normalizeOptionValue;
    private toNullableInteger;
    private cleanEmployeeText;
    private countEmployeeOption;
    private emptyEmployeeStats;
    listClientPolicies(userId: number, query: Record<string, string | string[] | undefined>, request?: Request): Promise<{
        items: ClientPolicyFileItem[];
        total: number;
    }>;
    getClientPolicyDetail(userId: number, id: string, request?: Request): Promise<ClientPolicyFileItem>;
    listClientDeclareProjects(userId: number, query: Record<string, string | string[] | undefined>, request?: Request): Promise<{
        items: ClientDeclareProjectItem[];
        total: number;
    }>;
    getClientDeclareProjectDetail(userId: number, projectId: string, regionId?: string): Promise<ClientDeclareProjectItem>;
    getClientProjectReadiness(userId: number, projectId: string, regionId?: string): Promise<ClientProjectReadiness>;
    getClientProjectMaterialReadiness(userId: number, projectId: string, regionId?: string): Promise<ClientProjectMaterialReadiness>;
    createClientProjectMaterialCheck(userId: number, projectId: string, input: ClientProjectMaterialCheckDto): Promise<ClientProjectMaterialReadiness>;
    private requireClientDeclareProject;
    private buildAndPersistMaterialCheck;
    private resolveProjectMaterialRequirement;
    private buildFallbackProjectMaterialRequirementItems;
    private loadMaterialRecords;
    private checkProjectMaterialRequirementItem;
    private extractMaterialRelationSummary;
    private parseMaterialRelationIds;
    private evaluateMaterialRecord;
    private getMaterialAttachmentField;
    private extractRecordYear;
    private parseJsonStringArray;
    private parseMaterialCheckSummary;
    private isFilledValue;
    private toNumberValue;
    private toClientProjectMaterialReadiness;
    createClientDeclarationDraft(userId: number, projectId: string, regionId?: string): Promise<ClientDeclarationItem>;
    listClientDeclarations(userId: number, query: Record<string, string | string[] | undefined>): Promise<{
        items: ClientDeclarationItem[];
        total: number;
    }>;
    getClientDeclarationStats(userId: number): Promise<{
        all: number;
        approved: number;
        draft: number;
        preparing: number;
        rejected: number;
        reviewing: number;
    }>;
    getClientDeclarationDetail(userId: number, id: string): Promise<ClientDeclarationDetail>;
    sendDueDeclarationNodeReminders(now?: Date): Promise<number>;
    private getDeclarationReminderHistory;
    private sendDueDeclarationNodeRemindersForAllNodes;
    private resolveDeclarationReminderRecipients;
    private autoAdvanceDueDeclarationFlows;
    private resolveFlowProgress;
    private completeDueDeclarationFlowNodes;
    private getCompletedFlowNodeNames;
    private isFlowNodeActive;
    syncClientDeclarationScheme(userId: number, id: string): Promise<ClientDeclarationItem>;
    advanceClientDeclarationFlow(userId: number, id: string, _input: ClientDeclarationFlowActionDto): Promise<ClientDeclarationItem>;
    private buildSchemeMaterialRequirementItems;
    getClientDeclarationMaterialReadiness(userId: number, id: string): Promise<ClientProjectMaterialReadiness>;
    createClientDeclarationMaterialCheck(userId: number, id: string): Promise<ClientProjectMaterialReadiness>;
    getEnterpriseWorkspaceDeclarationMaterialReadiness(enterpriseId: string, declarationId: string): Promise<ClientProjectMaterialReadiness>;
    getEnterpriseWorkspaceDeclarationGaoxinScore(enterpriseId: string, declarationId: string, scoreRules?: Record<string, unknown>): Promise<GaoxinScoreResult | null>;
    private hasCompleteFinanceStatement;
    getClientProjectGaoxinScore(userId: number, projectId: string, regionId?: string): Promise<GaoxinScoreResult>;
    getClientProjectSchemeScore(userId: number, projectId: string, regionId?: string): Promise<null | SchemeScoreResult>;
    getClientProjectGaoxinAiDiagnosis(userId: number, projectId: string, regionId?: string): Promise<GaoxinAiDiagnosisResult>;
    getClientDeclarationGaoxinScore(userId: number, id: string): Promise<GaoxinScoreResult>;
    getClientDeclarationSchemeScore(userId: number, id: string): Promise<null | SchemeScoreResult>;
    getClientDeclarationGaoxinAiDiagnosis(userId: number, id: string): Promise<GaoxinAiDiagnosisResult>;
    getClientDeclarationGaoxinBookDraft(userId: number, id: string): Promise<GaoxinBookDraftResult>;
    saveClientDeclarationGaoxinBookDraft(userId: number, id: string, input: SaveClientGaoxinBookDraftDto): Promise<GaoxinBookDraftResult>;
    getClientDeclarationGaoxinExportReadiness(userId: number, id: string): Promise<GaoxinExportReadinessResult>;
    downloadClientDeclarationGaoxinExportPackage(userId: number, id: string, response: Response): Promise<void>;
    private appendGaoxinExportSummarySheet;
    private appendGaoxinExportIssuesSheet;
    private appendGaoxinExportBookSheet;
    private appendGaoxinExportScoreSheet;
    private appendGaoxinExportMaterialSheet;
    private styleGaoxinExportSheet;
    private buildExportMaterialIssues;
    private buildExportScoreIssues;
    private buildExportBookIssues;
    private buildExportEvidenceChainIssues;
    private buildGaoxinAiDiagnosisFallback;
    private enhanceGaoxinAiDiagnosisWithAi;
    private buildGaoxinAiDiagnosisInput;
    private normalizeGaoxinAiDiagnosisResult;
    private normalizeGaoxinAiDiagnosisActions;
    private resolveGaoxinDiagnosisRiskLevel;
    private buildGaoxinDiagnosisSummary;
    private buildGaoxinDiagnosisNextSteps;
    private uniqueGaoxinDiagnosisActions;
    private getGaoxinDiagnosisSystemPrompt;
    private getGaoxinDiagnosisOutputSchema;
    private canUseClientDeclarationAi;
    private readStringFromUnknown;
    private readOptionalStringFromUnknown;
    private readStringArrayFromUnknown;
    private readEnumFromUnknown;
    private getOrCreateGaoxinBookDraft;
    private refreshGaoxinBookDraft;
    private buildGaoxinBookSections;
    private calculateGaoxinBookCompletionRate;
    private enterpriseBookField;
    private supplementalBookField;
    private getDefaultGaoxinBookSupplemental;
    private normalizeGaoxinBookSupplemental;
    private parseGaoxinBookSupplemental;
    private formatGaoxinBookDate;
    private toGaoxinBookString;
    private calculateGaoxinScore;
    private scoreGaoxinIp;
    private scoreGaoxinAchievement;
    private scoreGaoxinRdManagement;
    private buildGaoxinDocumentPackage;
    private assertGaoxinDocumentPackageSourceReady;
    private isGaoxinDocumentDraftCovered;
    private getGaoxinDocumentTemplates;
    private buildGaoxinDocumentMarkdown;
    private buildGaoxinDocumentWordHtml;
    private escapeHtmlText;
    private scoreGaoxinGrowth;
    private toGaoxinScoreCategory;
    private enrichGaoxinScoreCategories;
    private parseGaoxinAmount;
    private extractGaoxinYear;
    private isSelfDevelopedIp;
    private resolveGaoxinNetAssets;
    private scoreGaoxinGrowthRate;
    private getGaoxinGrowthGrade;
    private assessGaoxinIpQualitativeLevel;
    private uniqueGaoxinTransformations;
    private calculateGaoxinGrowthRate;
    private uniqueGaoxinSuggestions;
    private requireClientDeclaration;
    getClientEnterpriseProfileStats(userId: number): Promise<{
        attachmentRecords: number;
        calculatedAt: null;
        completedModules: number;
        completenessRate: number;
        enterpriseId: null;
        healthScore: number;
        highTechReadiness: HighTechProfileReadiness;
        items: never[];
        missingModules: never[];
        totalModules: number;
        totalRecords: number;
    } | {
        attachmentRecords: number;
        calculatedAt: string;
        completedModules: number;
        completenessRate: number;
        enterpriseId: string;
        healthScore: number;
        highTechReadiness: HighTechProfileReadiness;
        items: {
            attachmentCount: number;
            isCompleted: boolean;
            itemName: string;
            missingFields: any[];
            moduleKey: string;
            moduleName: string;
            recordCount: number;
            requiredMinCount: number;
            score: number;
            summary: string | null;
            tabKey: string;
        }[];
        missingModules: any[];
        totalModules: number;
        totalRecords: number;
    }>;
    recalculateClientEnterpriseProfileStats(userId: number): Promise<{
        attachmentRecords: number;
        calculatedAt: null;
        completedModules: number;
        completenessRate: number;
        enterpriseId: null;
        healthScore: number;
        highTechReadiness: HighTechProfileReadiness;
        items: never[];
        missingModules: never[];
        totalModules: number;
        totalRecords: number;
    } | {
        attachmentRecords: number;
        calculatedAt: string;
        completedModules: number;
        completenessRate: number;
        enterpriseId: string;
        healthScore: number;
        highTechReadiness: HighTechProfileReadiness;
        items: {
            attachmentCount: number;
            isCompleted: boolean;
            itemName: string;
            missingFields: any[];
            moduleKey: string;
            moduleName: string;
            recordCount: number;
            requiredMinCount: number;
            score: number;
            summary: string | null;
            tabKey: string;
        }[];
        missingModules: any[];
        totalModules: number;
        totalRecords: number;
    }>;
    recalculateEnterpriseProfileStats(enterpriseId: string): Promise<{
        attachmentRecords: number;
        calculatedAt: string;
        completedModules: number;
        completenessRate: number;
        enterpriseId: string;
        healthScore: number;
        highTechReadiness: HighTechProfileReadiness;
        items: {
            attachmentCount: number;
            isCompleted: boolean;
            itemName: string;
            missingFields: any[];
            moduleKey: string;
            moduleName: string;
            recordCount: number;
            requiredMinCount: number;
            score: number;
            summary: string | null;
            tabKey: string;
        }[];
        missingModules: any[];
        totalModules: number;
        totalRecords: number;
    }>;
    listClientEnterpriseRecords(userId: number, moduleKey: string, tabKey: string): Promise<{
        items: Record<string, unknown>[];
        total: number;
    }>;
    previewClientEnterpriseRecordFile(userId: number, moduleKey: string, tabKey: string, id: string, filePath: string, response: Response): Promise<void>;
    uploadClientEnterpriseMedia(userId: number, files: StoredUploadFile[]): Promise<{
        name: string;
        path: string;
        size: number;
    }[]>;
    previewClientEnterpriseMediaFile(userId: number, type: string, id: string, filePath: string, response: Response): Promise<void>;
    createClientEnterpriseRecord(userId: number, moduleKey: string, tabKey: string, input: SaveClientEnterpriseRecordDto): Promise<Record<string, unknown>>;
    updateClientEnterpriseRecord(userId: number, moduleKey: string, tabKey: string, id: string, input: SaveClientEnterpriseRecordDto): Promise<Record<string, unknown>>;
    getClientGaoxinDocumentPackage(userId: number): Promise<GaoxinDocumentPackageResult>;
    getGaoxinDocumentPackageForEnterprise(enterpriseId: string): Promise<GaoxinDocumentPackageResult>;
    adoptClientGaoxinDocumentPackage(userId: number, input: AdoptClientGaoxinDocumentPackageDto): Promise<{
        savedItems: Record<string, unknown>[];
        skippedItems: {
            key: string;
            title: string;
        }[];
        summary: string;
    }>;
    adoptGaoxinDocumentPackageForEnterprise(enterpriseId: string, keys?: string[]): Promise<{
        savedItems: Record<string, unknown>[];
        skippedItems: {
            key: string;
            title: string;
        }[];
        summary: string;
    }>;
    deleteClientEnterpriseRecord(userId: number, moduleKey: string, tabKey: string, id: string): Promise<{
        success: boolean;
    }>;
    clearClientEnterpriseRecordsByTab(userId: number, moduleKey: string, tabKey: string): Promise<{
        clearedCount: number;
        moduleKey: string;
        success: boolean;
        tabKey: string;
    }>;
    clearClientEnterpriseRecordsByModule(userId: number, moduleKey: string): Promise<{
        clearedCount: number;
        moduleKey: string;
        results: {
            clearedCount: number;
            tabKey: string;
        }[];
        success: boolean;
    }>;
    private refreshClientPropertyAutoCodesAfterChange;
    private syncClientResearchTransformationRelationsFromIps;
    private applyResearchTransformationRelationsFromIps;
    private resolveTransformationIdsByIpIds;
    private renumberClientIpCodes;
    private renumberClientTransformationCodes;
    private applyTransformationCodeFromRelatedIp;
    private getNextClientPropertySequentialCode;
    private resolveClientIpTypeSort;
    private resolveClientIpSortTime;
    private sortClientIpRowsForNumbering;
    private sortClientIpRowsForCodeGeneration;
    private sortClientPropertyRowsByRelatedIpCode;
    private resolveClientPropertyRowIpRank;
    private resolveClientIpCodeRank;
    private resolveClientPropertyRowCode;
    private sortClientRelationIdsByRelatedIpCode;
    private resolveEarliestRelatedIpId;
    private listClientPropertyDraftsSortedByIpCode;
    private resolveClientPropertyDraftIpRank;
    private resolveClientIpApplicationSortTime;
    private normalizeTransformationStoredName;
    private isClientRdCode;
    private formatSequentialCode;
    private getQueryValue;
    private normalizeDeclarationCapabilities;
    private requireDeclarationCapability;
    private requireSchemeCapability;
    private resolveClientDeclarationScheme;
    evaluateEnterpriseQualificationRules(enterpriseId: string, config: Record<string, unknown>): Promise<{
        missing: string[];
        status: 'eligible' | 'ineligible';
    }>;
    getEnterpriseQualificationRuleDetails(enterpriseId: string, config: Record<string, unknown>): Promise<{
        mode: string;
        rules: ({
            actual: number | null;
            expected: number;
            key: string | undefined;
            label: string;
            operator: string | undefined;
            passed: boolean;
            source: string;
            type: "metric";
            unit: string;
            valueType: "number" | "boolean";
        } | {
            actual: number;
            expected: number;
            key: string | undefined;
            label: string;
            operator: string;
            passed: boolean;
            source: string;
            type: "certificate";
            unit: string;
            valueType: "boolean";
        })[];
        status: "eligible" | "ineligible";
    }>;
    private resolveCurrentDeclarationMatchedScheme;
    getEnterpriseFlowNodeQualificationDetails(enterpriseId: string, nodes: Array<{
        code?: string;
        name?: string;
        qualificationPresetIds?: string[];
    }>): Promise<{
        code: string;
        name: string;
        preconditions: {
            description: string | null;
            id: string;
            name: string;
            rules: ({
                actual: number | null;
                expected: number;
                key: string | undefined;
                label: string;
                operator: string | undefined;
                passed: boolean;
                source: string;
                type: "metric";
                unit: string;
                valueType: "number" | "boolean";
            } | {
                actual: number;
                expected: number;
                key: string | undefined;
                label: string;
                operator: string;
                passed: boolean;
                source: string;
                type: "certificate";
                unit: string;
                valueType: "boolean";
            })[];
            status: "eligible" | "ineligible";
            version: string | null;
        }[];
        status: "eligible" | "ineligible";
    }[]>;
    private isMetricQualificationPassed;
    private evaluateQualificationRules;
    private loadQualificationEvaluationContext;
    private resolveFlowNodeQualifications;
    private describeQualificationFailure;
    private evaluateEnterprisePreset;
    private loadEnterprisePresetMetrics;
    private hasAnyFilledValue;
    private isFinanceAttachmentMatch;
    private hasAnyRelationValue;
    private isIpRdPsChainComplete;
    private parseMetricRelationIds;
    private describeEnterprisePresetFailure;
    private getSchemeInitialNodeName;
    private getDeclarationRegionId;
    private resolveDeclarationRegionSnapshot;
    private calculateSchemeScore;
    private parseScoreRuleConfig;
    private resolveSchemeLadderScore;
    private isSupportedSchemeScoreSource;
    private loadSchemeScoreMetrics;
    private parseJsonValue;
    private toObjectValue;
    private evaluateFlowNodeTiming;
    private resolveFlowNodeDeadline;
    private getCalendarDayDistance;
    private describeFlowNode;
    private describeFlowNodeTimeRule;
    private describeFlowNodeYearScope;
    private resolveFlowNodeStartedAt;
    private toBjtDateParts;
    private toValidDate;
    private toFlowEndOfDay;
    private isFlowNodeWaiting;
    private toFlowMonthDay;
    private formatFlowMonthDay;
    private toNonNegativeInteger;
    private toPositiveInteger;
    private appendSchemeFlowHistory;
    private resolveCurrentEnterprisePolicyRegionIds;
    private getMissingEnterpriseProfileFields;
    private toClientPolicyFileItem;
    private toClientDeclarationItem;
    private toExistingClientDeclarationSummary;
    private buildClientDeclarationFlow;
    private buildClientDeclarationFlowNodes;
    private buildClientDeclarationFlowEvents;
    private loadLatestDeclarationMaterialSnapshot;
    private normalizeDeclarationMaterialSnapshot;
    private toClientDeclarationMaterialSnapshot;
    private getProfileModuleLabel;
    private normalizeDate;
    private formatDate;
    private requireUser;
    private getOrCreateClientUserProfile;
    private resolveCompanyContext;
    private listAccessibleCompanies;
    private toClientCompany;
    private toClientMe;
    private toClientEnterpriseContact;
    private toClientMaterialRecord;
    private listIamAccessibleCompanies;
    private toCompanyRoleName;
    private resolveUploadPreviewContentType;
    private buildClientProtectedAccessUrl;
    private emptyEnterpriseProfileStats;
    private calculateProfileStatItem;
    private getProfileStatMissingFields;
    private isProfileStatValueFilled;
    private roundStatNumber;
    private toEnterpriseProfileStatsPayload;
    private buildHighTechProfileReadiness;
    private parseProfileStatJsonArray;
    private getProfileStatItemConfigs;
    private getProfileRecordConfig;
    private findProfileRecordOrFail;
    private assertClientInvoiceContractScope;
    private toProfileRecordEntityData;
    private normalizeClientCertificateQualification;
    private toProfileRecordPayload;
    private enrichClientPropertyRelationLabels;
    private enrichClientPropertyDraftRelationLabels;
    private formatClientPropertyRelationLabel;
    private getProfileRecordAttachmentPaths;
    private parseProfileRecordAttachmentPaths;
    private normalizeProfileRecordValue;
    private getClientEnterpriseBasicProfileByEnterpriseId;
    private getClientBasicProfileExtra;
    private replaceClientEnterpriseShareholders;
    private requireClientEnterpriseShareholder;
    private toClientEnterpriseShareholder;
    private toClientEnterpriseShareholderEntityData;
    private upsertDefaultEnterpriseContact;
    private parseClientDate;
    private formatClientDate;
    private normalizeMainAreas;
    private normalizeNullableFlag;
    private toNullableNumber;
    private normalizeConfidenceScore;
    private normalizeOptionalConfidenceScore;
    private toNullableNumericString;
    private toNullableStringFromUnknown;
    private parseJsonObject;
    private requireCurrentEnterpriseId;
    private getCurrentEnterpriseIdOrNull;
    private clearDefaultContacts;
    private requireBuiltinTemplate;
    private normalizeRequiredText;
    private toNullableString;
    private generateEnterpriseCode;
    private generateDeclarationNo;
}
export {};
