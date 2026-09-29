import type { Request, Response } from 'express';
import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { BindCompanyDto, ClientDeclarationFlowActionDto, AdoptClientGaoxinDocumentPackageDto, ApproveClientAiDraftsDto, ClientProjectMaterialCheckDto, CreateClientIpRecognitionTaskDto, CreateClientProductServiceGenerationDto, CreateClientResearchAutoMatchDto, CreateClientResearchGenerationDto, CreateClientTransformationGenerationDto, SaveClientGaoxinBookDraftDto, SaveClientEnterpriseBasicProfileDto, SaveClientEnterpriseContactDto, SaveClientEnterpriseRecordDto, SaveClientEnterpriseShareholderDto, SwitchCurrentCompanyDto, UpdateClientAiDraftDto, UpdateClientEnterpriseProfileDto, UpdateClientMeDto } from './dto';
import { ClientService } from './client.service';
type StoredUploadFile = {
    filename: string;
    mimetype?: string;
    originalname: string;
    path?: string;
    size: number;
};
export declare class ClientController {
    private readonly clientService;
    constructor(clientService: ClientService);
    getMe(user: CurrentUser): Promise<Record<string, unknown>>;
    updateMe(user: CurrentUser, body: UpdateClientMeDto): Promise<Record<string, unknown>>;
    getCompanies(user: CurrentUser): Promise<{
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
    }[]>;
    getCurrentCompany(user: CurrentUser): Promise<{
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
    } | null>;
    switchCurrentCompany(user: CurrentUser, body: SwitchCurrentCompanyDto): Promise<{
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
    }>;
    bindCompany(user: CurrentUser, body: BindCompanyDto): Promise<{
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
    }>;
    getEnterpriseProfile(user: CurrentUser): Promise<{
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
    updateEnterpriseProfile(user: CurrentUser, body: UpdateClientEnterpriseProfileDto): Promise<{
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
    getEnterpriseBasicProfile(user: CurrentUser): Promise<{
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
        shareholders: {
            citizen_type: null | number;
            id: string;
            idcard: null | string;
            invest_money: null | number;
            xname: null | string;
        }[];
        tax_id: null | string;
        vcAmount: null | number;
        zip_code: null | string;
    }>;
    updateEnterpriseBasicProfile(user: CurrentUser, body: SaveClientEnterpriseBasicProfileDto): Promise<{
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
        shareholders: {
            citizen_type: null | number;
            id: string;
            idcard: null | string;
            invest_money: null | number;
            xname: null | string;
        }[];
        tax_id: null | string;
        vcAmount: null | number;
        zip_code: null | string;
    }>;
    listEnterpriseShareholders(user: CurrentUser): Promise<{
        citizen_type: null | number;
        id: string;
        idcard: null | string;
        invest_money: null | number;
        xname: null | string;
    }[]>;
    createEnterpriseShareholder(user: CurrentUser, body: SaveClientEnterpriseShareholderDto): Promise<{
        citizen_type: null | number;
        id: string;
        idcard: null | string;
        invest_money: null | number;
        xname: null | string;
    }>;
    updateEnterpriseShareholder(user: CurrentUser, id: string, body: SaveClientEnterpriseShareholderDto): Promise<{
        citizen_type: null | number;
        id: string;
        idcard: null | string;
        invest_money: null | number;
        xname: null | string;
    }>;
    deleteEnterpriseShareholder(user: CurrentUser, id: string): Promise<void>;
    getEnterpriseContacts(user: CurrentUser): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }[]>;
    createEnterpriseContact(user: CurrentUser, body: SaveClientEnterpriseContactDto): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }>;
    updateEnterpriseContact(user: CurrentUser, id: string, body: SaveClientEnterpriseContactDto): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }>;
    getMaterialTemplates(): {
        description: string;
        fileName: string;
        id: string;
        materialType: string;
        name: string;
        required: boolean;
        updateTime: string;
        version: string;
    }[];
    downloadMaterialTemplate(id: string, response: Response): Promise<void>;
    uploadMaterial(user: CurrentUser, file: StoredUploadFile | undefined, templateId: string, request: Request): Promise<{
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
    getMaterials(user: CurrentUser): Promise<{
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
    previewEnterpriseMaterial(user: CurrentUser, id: string, response: Response): Promise<void>;
    getMaterialErrors(user: CurrentUser, id: string): Promise<{
        fieldName: string | null;
        id: string;
        message: string;
        rawValue: string | null;
        rowNumber: number | null;
        sheetName: string | null;
        suggestion: string | null;
    }[]>;
    getEnterpriseEmployeeStats(user: CurrentUser): Promise<{
        activeCount: number;
        attachmentCount: number;
        education: {};
        researchCount: number;
        researchRatio: number;
        title: {};
        total: number;
    }>;
    downloadEnterpriseEmployeeTemplate(response: Response): Promise<void>;
    exportEnterpriseEmployees(user: CurrentUser, response: Response): Promise<void>;
    previewEnterpriseEmployeeImport(user: CurrentUser, files: StoredUploadFile[] | undefined): Promise<{
        materialId: string;
        rows: {
            action: "create" | "error" | "skip" | "update";
            data: {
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
            errors: {
                fieldName: null | string;
                message: string;
                rawValue?: null | string;
                rowNumber: number;
                sheetName?: null | string;
                suggestion?: null | string;
            }[];
            importable: boolean;
            key: string;
            matchedEmployeeId: null | string;
            rowNumber: number;
            sheetName: string;
        }[];
        source: {
            companyName: null | string;
            creditCode: null | string;
            fileName: string;
            fileType: "excel" | "pdf" | "unknown";
            queryPeriod: null | string;
            recognitionMode: "excel" | "pdf_text" | "vision" | "unknown";
        };
        summary: {
            createCount: number;
            errorCount: number;
            importableCount: number;
            readCount: number;
            skippedCount: number;
            status: "invalid" | "partial" | "valid";
            updateCount: number;
        };
    }>;
    confirmEnterpriseEmployeeImport(user: CurrentUser, body: {
        materialId?: string;
        skippedKeys?: string[];
    }): Promise<{
        materialId: string;
        summary: {
            createCount?: number;
            employeeCount: number;
            errorCount: number;
            importableCount?: number;
            skippedCount?: number;
            status: "invalid" | "partial" | "valid";
            updateCount?: number;
        };
    }>;
    listPolicies(user: CurrentUser, query: Record<string, string | string[] | undefined>, request: Request): Promise<{
        items: {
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
        }[];
        total: number;
    }>;
    getPolicyDetail(user: CurrentUser, id: string, request: Request): Promise<{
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
    }>;
    listProjects(user: CurrentUser, query: Record<string, string | string[] | undefined>, request: Request): Promise<{
        items: {
            applicableObjects: null | string;
            basicDescription: null | string;
            canCreateDeclaration: boolean;
            existingDeclaration: {
                declarationNo: string;
                id: string;
                regionId: null | string;
                regionName: null | string;
                status: string;
                updateTime: string;
            } | null;
            id: string;
            matchedPolicies: {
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
            }[];
            matchedPolicyCount: number;
            name: string;
            nearestDeadline: null | string;
            policyType: null | string;
            regionNames: string[];
            scheme: null | {
                capabilities: {
                    exportPackage: boolean;
                    gaoxinScore: boolean;
                    score: boolean;
                };
                flowTemplate: {
                    nodes?: {
                        code?: string;
                        description?: string;
                        name?: string;
                        qualificationPresetIds?: string[];
                        qualificationSnapshots?: Array<{
                            name?: string;
                            rules?: Record<string, unknown>;
                        }>;
                        role?: string;
                        timeRule?: {
                            endDate?: string;
                            endDay?: number;
                            endMonth?: number;
                            endOffsetDays?: number;
                            maxHandleDays?: number;
                            mode?: "always" | "annual_window" | "date_range" | "relative_days";
                            startDate?: string;
                            startDay?: number;
                            startMonth?: number;
                            startOffsetDays?: number;
                        };
                        type?: string;
                        yearScope?: {
                            mode?: "current" | "previous" | "recent_years" | "specified";
                            recentYears?: number;
                            specifiedYear?: number;
                        };
                    }[];
                };
                id: string;
                materialRules: unknown;
                qualification: {
                    missing: string[];
                    status: "eligible" | "ineligible";
                };
                qualificationRules: unknown;
                regionId: null | string;
                schemeName: string;
                scoreRules: unknown;
                version: string;
            };
            subsidyText: null | string;
        }[];
        total: number;
    }>;
    getProjectDetail(user: CurrentUser, id: string, regionId?: string): Promise<{
        applicableObjects: null | string;
        basicDescription: null | string;
        canCreateDeclaration: boolean;
        existingDeclaration: {
            declarationNo: string;
            id: string;
            regionId: null | string;
            regionName: null | string;
            status: string;
            updateTime: string;
        } | null;
        id: string;
        matchedPolicies: {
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
        }[];
        matchedPolicyCount: number;
        name: string;
        nearestDeadline: null | string;
        policyType: null | string;
        regionNames: string[];
        scheme: null | {
            capabilities: {
                exportPackage: boolean;
                gaoxinScore: boolean;
                score: boolean;
            };
            flowTemplate: {
                nodes?: {
                    code?: string;
                    description?: string;
                    name?: string;
                    qualificationPresetIds?: string[];
                    qualificationSnapshots?: Array<{
                        name?: string;
                        rules?: Record<string, unknown>;
                    }>;
                    role?: string;
                    timeRule?: {
                        endDate?: string;
                        endDay?: number;
                        endMonth?: number;
                        endOffsetDays?: number;
                        maxHandleDays?: number;
                        mode?: "always" | "annual_window" | "date_range" | "relative_days";
                        startDate?: string;
                        startDay?: number;
                        startMonth?: number;
                        startOffsetDays?: number;
                    };
                    type?: string;
                    yearScope?: {
                        mode?: "current" | "previous" | "recent_years" | "specified";
                        recentYears?: number;
                        specifiedYear?: number;
                    };
                }[];
            };
            id: string;
            materialRules: unknown;
            qualification: {
                missing: string[];
                status: "eligible" | "ineligible";
            };
            qualificationRules: unknown;
            regionId: null | string;
            schemeName: string;
            scoreRules: unknown;
            version: string;
        };
        subsidyText: null | string;
    }>;
    getProjectReadiness(user: CurrentUser, id: string, regionId?: string): Promise<{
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
        status: "needs_profile" | "ready";
    }>;
    getProjectMaterialReadiness(user: CurrentUser, id: string, regionId?: string): Promise<{
        checkId: string;
        checkedAt: string;
        checkStatus: "missing" | "partial" | "passed";
        enterpriseId: string;
        items: {
            attachmentMissing: boolean;
            checkStatus: "missing" | "partial" | "passed";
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
        }[];
        missingItems: number;
        passedItems: number;
        projectId: string;
        projectName: string;
        readinessScore: number;
        requirementId: string;
        requirementName: string;
        riskLevel: "high" | "low" | "medium";
        totalItems: number;
        version: string;
    }>;
    getProjectGaoxinScore(user: CurrentUser, id: string, regionId?: string): Promise<{
        calculatedAt: string;
        categories: {
            deductions: string[];
            evidence: string[];
            evidenceChain: {
                complete: boolean;
                missing: string[];
                summary: string;
            };
            key: "achievement" | "growth" | "ip" | "rdManagement";
            label: string;
            maxScore: number;
            missingEvidenceCount: number;
            riskLevel: "high" | "low" | "medium";
            ruleItems: string[];
            score: number;
            subItems: {
                basis: string;
                expertReviewRequired: boolean;
                grade: string;
                key: string;
                label: string;
                maxScore: number;
                score: number;
                scoreRange: string;
            }[];
            suggestions: {
                moduleKey: string;
                tabKey: string;
                text: string;
            }[];
        }[];
        passScore: number;
        passed: boolean;
        riskLevel: "high" | "low" | "medium";
        ruleVersion: string;
        sourceCounts: Record<string, number>;
        summary: string;
        totalScore: number;
    }>;
    getProjectSchemeScore(user: CurrentUser, id: string, regionId?: string): Promise<{
        items: {
            label: string;
            maxScore: number;
            score: number;
            source: string;
            value: number;
        }[];
        passScore: number;
        passed: boolean;
        schemeId: string;
        schemeVersion: string;
        totalScore: number;
    } | null>;
    getProjectGaoxinAiDiagnosis(user: CurrentUser, id: string, regionId?: string): Promise<{
        adapterError?: string;
        adapterStatus: "fallback_after_error" | "fallback_not_configured" | "success";
        advantages: string[];
        aiModel?: string;
        aiTaskId?: string;
        bookCompletionRate?: number;
        conclusion: "can_try" | "not_ready" | "recommended";
        generatedAt: string;
        materialReadinessScore: number;
        mode: "ai" | "rule";
        nextSteps: string[];
        priorityActions: {
            actionText: string;
            description: string;
            key: string;
            moduleKey?: string;
            priority: "high" | "low" | "medium";
            tabKey?: string;
            title: string;
        }[];
        projectId: string;
        projectName: string;
        riskLevel: "high" | "low" | "medium";
        risks: string[];
        scoreGap: number;
        summary: string;
        totalScore: number;
    }>;
    createProjectMaterialCheck(user: CurrentUser, id: string, body: ClientProjectMaterialCheckDto): Promise<{
        checkId: string;
        checkedAt: string;
        checkStatus: "missing" | "partial" | "passed";
        enterpriseId: string;
        items: {
            attachmentMissing: boolean;
            checkStatus: "missing" | "partial" | "passed";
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
        }[];
        missingItems: number;
        passedItems: number;
        projectId: string;
        projectName: string;
        readinessScore: number;
        requirementId: string;
        requirementName: string;
        riskLevel: "high" | "low" | "medium";
        totalItems: number;
        version: string;
    }>;
    createDeclarationDraft(user: CurrentUser, id: string, body: ClientProjectMaterialCheckDto): Promise<{
        activeNodeNames: string[];
        capabilities: {
            exportPackage: boolean;
            gaoxinScore: boolean;
            score: boolean;
        };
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
    }>;
    listDeclarations(user: CurrentUser, query: Record<string, string | string[] | undefined>): Promise<{
        items: {
            activeNodeNames: string[];
            capabilities: {
                exportPackage: boolean;
                gaoxinScore: boolean;
                score: boolean;
            };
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
        }[];
        total: number;
    }>;
    getDeclarationStats(user: CurrentUser): Promise<{
        all: number;
        approved: number;
        draft: number;
        preparing: number;
        rejected: number;
        reviewing: number;
    }>;
    getDeclarationDetail(user: CurrentUser, id: string): Promise<{
        activeNodeNames: string[];
        capabilities: {
            exportPackage: boolean;
            gaoxinScore: boolean;
            score: boolean;
        };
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
    } & {
        appliedScheme: null | {
            id: string;
            schemeName: string;
            version: string;
        };
        flow: {
            auditNodes: {
                description: string;
                nodeName: string;
                order: number;
                qualification: {
                    missing: string[];
                    presetNames: string[];
                    status: "eligible" | "ineligible";
                };
                status: "completed" | "current" | "pending" | "rejected" | "waiting";
                time: null | string;
                timeNodeDescription: string;
                timeRuleDescription: string;
            }[];
            events: {
                description: string;
                nodeName: string;
                occurredAt: string;
                status: "completed" | "current" | "pending" | "rejected";
                title: string;
                type: "audit" | "material_snapshot" | "replenishment" | "submit";
            }[];
            materialSnapshot: {
                checkedAt: null | string;
                checkId: null | string;
                items: {
                    attachmentMissing: boolean;
                    checkStatus: "missing" | "partial" | "passed";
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
                }[];
                readinessScore: number;
                source: "declaration_snapshot" | "latest_check";
            };
            replenishment: null | {
                reason: string;
                requestedAt: string;
                status: "pending" | "resolved";
            };
            submitRecord: null | {
                declarationNo: string;
                nodeName: string;
                submitTime: string;
            };
        };
        matchedScheme: null | {
            id: string;
            qualificationStatus: "eligible" | "ineligible";
            regionId: null | string;
            regionName: string;
            schemeName: string;
            version: string;
        };
        qualification: {
            missing: string[];
            status: "eligible" | "ineligible";
        } | null;
    }>;
    getDeclarationMaterialReadiness(user: CurrentUser, id: string): Promise<{
        checkId: string;
        checkedAt: string;
        checkStatus: "missing" | "partial" | "passed";
        enterpriseId: string;
        items: {
            attachmentMissing: boolean;
            checkStatus: "missing" | "partial" | "passed";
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
        }[];
        missingItems: number;
        passedItems: number;
        projectId: string;
        projectName: string;
        readinessScore: number;
        requirementId: string;
        requirementName: string;
        riskLevel: "high" | "low" | "medium";
        totalItems: number;
        version: string;
    }>;
    getDeclarationGaoxinScore(user: CurrentUser, id: string): Promise<{
        calculatedAt: string;
        categories: {
            deductions: string[];
            evidence: string[];
            evidenceChain: {
                complete: boolean;
                missing: string[];
                summary: string;
            };
            key: "achievement" | "growth" | "ip" | "rdManagement";
            label: string;
            maxScore: number;
            missingEvidenceCount: number;
            riskLevel: "high" | "low" | "medium";
            ruleItems: string[];
            score: number;
            subItems: {
                basis: string;
                expertReviewRequired: boolean;
                grade: string;
                key: string;
                label: string;
                maxScore: number;
                score: number;
                scoreRange: string;
            }[];
            suggestions: {
                moduleKey: string;
                tabKey: string;
                text: string;
            }[];
        }[];
        passScore: number;
        passed: boolean;
        riskLevel: "high" | "low" | "medium";
        ruleVersion: string;
        sourceCounts: Record<string, number>;
        summary: string;
        totalScore: number;
    }>;
    syncDeclarationScheme(user: CurrentUser, id: string): Promise<{
        activeNodeNames: string[];
        capabilities: {
            exportPackage: boolean;
            gaoxinScore: boolean;
            score: boolean;
        };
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
    }>;
    advanceDeclarationFlow(user: CurrentUser, id: string, body: ClientDeclarationFlowActionDto): Promise<{
        activeNodeNames: string[];
        capabilities: {
            exportPackage: boolean;
            gaoxinScore: boolean;
            score: boolean;
        };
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
    }>;
    getDeclarationSchemeScore(user: CurrentUser, id: string): Promise<{
        items: {
            label: string;
            maxScore: number;
            score: number;
            source: string;
            value: number;
        }[];
        passScore: number;
        passed: boolean;
        schemeId: string;
        schemeVersion: string;
        totalScore: number;
    } | null>;
    getDeclarationGaoxinAiDiagnosis(user: CurrentUser, id: string): Promise<{
        adapterError?: string;
        adapterStatus: "fallback_after_error" | "fallback_not_configured" | "success";
        advantages: string[];
        aiModel?: string;
        aiTaskId?: string;
        bookCompletionRate?: number;
        conclusion: "can_try" | "not_ready" | "recommended";
        generatedAt: string;
        materialReadinessScore: number;
        mode: "ai" | "rule";
        nextSteps: string[];
        priorityActions: {
            actionText: string;
            description: string;
            key: string;
            moduleKey?: string;
            priority: "high" | "low" | "medium";
            tabKey?: string;
            title: string;
        }[];
        projectId: string;
        projectName: string;
        riskLevel: "high" | "low" | "medium";
        risks: string[];
        scoreGap: number;
        summary: string;
        totalScore: number;
    }>;
    getDeclarationGaoxinBookDraft(user: CurrentUser, id: string): Promise<{
        completionRate: number;
        declarationId: string;
        draftId: string;
        generatedAt: string;
        projectId: string;
        projectName: string;
        sections: {
            description: string;
            fields: {
                editable: boolean;
                key: string;
                label: string;
                moduleKey?: string;
                source: "enterprise_profile" | "supplemental";
                tabKey?: string;
                value: null | string;
            }[];
            key: string;
            records: {
                fields: {
                    editable: boolean;
                    key: string;
                    label: string;
                    moduleKey?: string;
                    source: "enterprise_profile" | "supplemental";
                    tabKey?: string;
                    value: null | string;
                }[];
                id: string;
                title: string;
            }[];
            title: string;
        }[];
        status: string;
        supplemental: Record<string, string>;
    }>;
    saveDeclarationGaoxinBookDraft(user: CurrentUser, id: string, body: SaveClientGaoxinBookDraftDto): Promise<{
        completionRate: number;
        declarationId: string;
        draftId: string;
        generatedAt: string;
        projectId: string;
        projectName: string;
        sections: {
            description: string;
            fields: {
                editable: boolean;
                key: string;
                label: string;
                moduleKey?: string;
                source: "enterprise_profile" | "supplemental";
                tabKey?: string;
                value: null | string;
            }[];
            key: string;
            records: {
                fields: {
                    editable: boolean;
                    key: string;
                    label: string;
                    moduleKey?: string;
                    source: "enterprise_profile" | "supplemental";
                    tabKey?: string;
                    value: null | string;
                }[];
                id: string;
                title: string;
            }[];
            title: string;
        }[];
        status: string;
        supplemental: Record<string, string>;
    }>;
    getDeclarationGaoxinExportReadiness(user: CurrentUser, id: string): Promise<{
        bookCompletionRate: null | number;
        canExport: boolean;
        declarationId: string;
        generatedAt: string;
        gaoxinScore: null | number;
        hasGaoxinContent: boolean;
        issueCounts: Record<"error" | "info" | "warning", number>;
        issues: {
            actionText: string;
            blockingExport: boolean;
            description: string;
            key: string;
            level: "error" | "info" | "warning";
            moduleKey?: string;
            source: "book" | "enterprise_profile" | "evidence_chain" | "material" | "score";
            tabKey?: string;
            title: string;
        }[];
        materialReadinessScore: number;
        projectId: string;
        projectName: string;
        riskLevel: "high" | "low" | "medium";
        status: "high_risk" | "needs_completion" | "ready";
        summary: string;
    }>;
    downloadDeclarationGaoxinExportPackage(user: CurrentUser, id: string, response: Response): Promise<void>;
    createDeclarationMaterialCheck(user: CurrentUser, id: string): Promise<{
        checkId: string;
        checkedAt: string;
        checkStatus: "missing" | "partial" | "passed";
        enterpriseId: string;
        items: {
            attachmentMissing: boolean;
            checkStatus: "missing" | "partial" | "passed";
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
        }[];
        missingItems: number;
        passedItems: number;
        projectId: string;
        projectName: string;
        readinessScore: number;
        requirementId: string;
        requirementName: string;
        riskLevel: "high" | "low" | "medium";
        totalItems: number;
        version: string;
    }>;
    getEnterpriseProfileStats(user: CurrentUser): Promise<{
        attachmentRecords: number;
        calculatedAt: null;
        completedModules: number;
        completenessRate: number;
        enterpriseId: null;
        healthScore: number;
        highTechReadiness: {
            gaps: {
                actionText: string;
                blocking: boolean;
                description: string;
                itemName: string;
                moduleKey: "account" | "basic" | "certificate" | "contract" | "document" | "employee" | "finance" | "photo" | "property";
                tabKey: string;
            }[];
            readyItems: number;
            readinessRate: number;
            status: "high_risk" | "needs_completion" | "ready";
            summary: string;
            totalItems: number;
        };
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
        highTechReadiness: {
            gaps: {
                actionText: string;
                blocking: boolean;
                description: string;
                itemName: string;
                moduleKey: "account" | "basic" | "certificate" | "contract" | "document" | "employee" | "finance" | "photo" | "property";
                tabKey: string;
            }[];
            readyItems: number;
            readinessRate: number;
            status: "high_risk" | "needs_completion" | "ready";
            summary: string;
            totalItems: number;
        };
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
    recalculateEnterpriseProfileStats(user: CurrentUser): Promise<{
        attachmentRecords: number;
        calculatedAt: null;
        completedModules: number;
        completenessRate: number;
        enterpriseId: null;
        healthScore: number;
        highTechReadiness: {
            gaps: {
                actionText: string;
                blocking: boolean;
                description: string;
                itemName: string;
                moduleKey: "account" | "basic" | "certificate" | "contract" | "document" | "employee" | "finance" | "photo" | "property";
                tabKey: string;
            }[];
            readyItems: number;
            readinessRate: number;
            status: "high_risk" | "needs_completion" | "ready";
            summary: string;
            totalItems: number;
        };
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
        highTechReadiness: {
            gaps: {
                actionText: string;
                blocking: boolean;
                description: string;
                itemName: string;
                moduleKey: "account" | "basic" | "certificate" | "contract" | "document" | "employee" | "finance" | "photo" | "property";
                tabKey: string;
            }[];
            readyItems: number;
            readinessRate: number;
            status: "high_risk" | "needs_completion" | "ready";
            summary: string;
            totalItems: number;
        };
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
    uploadIpRecognitionPdfs(user: CurrentUser, files: StoredUploadFile[] | undefined, request: Request): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    getIpRecognitionTask(user: CurrentUser, id: string): Promise<{
        createTime: string;
        drafts?: {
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
        }[];
        errorMessage: null | string;
        finishedAt: null | string;
        id: string;
        inputSnapshot: Record<string, unknown>;
        result: {
            confidence: null | string;
            id: string;
            scene: string;
            status: string;
            structuredResult: Record<string, unknown>;
            summary: null | string;
        } | null;
        resultId: null | string;
        scene: string;
        status: string;
        updateTime: string;
    }>;
    listPropertyAiTasks(user: CurrentUser): Promise<{
        items: {
            drafts: {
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
            }[];
            createTime: string;
            errorMessage: null | string;
            finishedAt: null | string;
            id: string;
            inputSnapshot: Record<string, unknown>;
            result: {
                confidence: null | string;
                id: string;
                scene: string;
                status: string;
                structuredResult: Record<string, unknown>;
                summary: null | string;
            } | null;
            resultId: null | string;
            scene: string;
            status: string;
            updateTime: string;
        }[];
        total: number;
    }>;
    getPropertyEvidenceSummary(user: CurrentUser): Promise<{
        chains: {
            gaps: string[];
            id: string;
            ip: {
                id: string;
                name: string;
                number: null | string;
            }[];
            name: string;
            number: null | string;
            ps: {
                id: string;
                name: string;
                number: null | string;
            }[];
            transformation: {
                id: string;
                name: string;
                number: null | string;
            }[];
        }[];
        generatedAt: string;
        gaps: string[];
        checklist: {
            detail: string;
            key: string;
            label: string;
            status: "missing" | "passed" | "warning";
        }[];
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
    }>;
    classifyPropertyTechnologyFields(user: CurrentUser): Promise<{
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
    getPropertyAiReadiness(user: CurrentUser): Promise<{
        ai: {
            configured: boolean;
            enabled: boolean;
            message: string;
        };
        generatedAt: string;
        mode: "ai_only" | "fallback_only";
    }>;
    repairPropertyEvidenceRelations(user: CurrentUser): Promise<{
        changedRecords: number;
        repairedAt: string;
        scannedRecords: number;
    }>;
    createIpRecognitionTask(user: CurrentUser, body: CreateClientIpRecognitionTaskDto, request: Request): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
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
        }[];
        taskId: string;
        total: number;
    } | {
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listIpRecognitionDrafts(user: CurrentUser, request: Request): Promise<{
        items: {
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
        }[];
        total: number;
    }>;
    patchIpRecognitionDraft(user: CurrentUser, id: string, body: UpdateClientAiDraftDto, request: Request): Promise<{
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
    }>;
    uploadFinanceAiParseFiles(user: CurrentUser, files: StoredUploadFile[] | undefined, request: Request): Promise<{
        drafts: {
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
        }[];
        taskId: string;
        total: number;
    }>;
    listFinanceAiParseDrafts(user: CurrentUser, request: Request): Promise<{
        items: {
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
        }[];
        total: number;
    }>;
    approveFinanceAiParseDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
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
    rejectFinanceAiParseDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteFinanceAiParseDraft(user: CurrentUser, id: string): Promise<{
        id: string;
        success: boolean;
    }>;
    updateIpRecognitionDraft(user: CurrentUser, id: string, body: UpdateClientAiDraftDto, request: Request): Promise<{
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
    }>;
    approveIpRecognitionDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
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
    rejectIpRecognitionDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteIpRecognitionDraft(user: CurrentUser, id: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    retryIpRecognitionDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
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
        }[];
        taskId: string;
        total: number;
    }>;
    listTransformationGenerationSources(user: CurrentUser): Promise<{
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
    createTransformationGenerationTask(user: CurrentUser, body: CreateClientTransformationGenerationDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    getTransformationGenerationTask(user: CurrentUser, id: string): Promise<{
        createTime: string;
        drafts?: {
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
        }[];
        errorMessage: null | string;
        finishedAt: null | string;
        id: string;
        inputSnapshot: Record<string, unknown>;
        result: {
            confidence: null | string;
            id: string;
            scene: string;
            status: string;
            structuredResult: Record<string, unknown>;
            summary: null | string;
        } | null;
        resultId: null | string;
        scene: string;
        status: string;
        updateTime: string;
    }>;
    listTransformationGenerationDrafts(user: CurrentUser): Promise<{
        items: {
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
        }[];
        total: number;
    }>;
    patchTransformationGenerationDraft(user: CurrentUser, id: string, body: UpdateClientAiDraftDto): Promise<{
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
    }>;
    updateTransformationGenerationDraft(user: CurrentUser, id: string, body: UpdateClientAiDraftDto): Promise<{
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
    }>;
    approveTransformationGenerationDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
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
    rejectTransformationGenerationDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteTransformationGenerationDraft(user: CurrentUser, id: string): Promise<{
        id: string;
        success: boolean;
    }>;
    listResearchGenerationSources(user: CurrentUser): Promise<{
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
    createResearchGenerationTask(user: CurrentUser, body: CreateClientResearchGenerationDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    createResearchAutoMatchTask(user: CurrentUser, body: CreateClientResearchAutoMatchDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
        warning: string | null;
    }>;
    previewResearchAutoMatch(user: CurrentUser, body: CreateClientResearchAutoMatchDto): Promise<{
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
    getResearchGenerationTask(user: CurrentUser, id: string): Promise<{
        createTime: string;
        drafts?: {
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
        }[];
        errorMessage: null | string;
        finishedAt: null | string;
        id: string;
        inputSnapshot: Record<string, unknown>;
        result: {
            confidence: null | string;
            id: string;
            scene: string;
            status: string;
            structuredResult: Record<string, unknown>;
            summary: null | string;
        } | null;
        resultId: null | string;
        scene: string;
        status: string;
        updateTime: string;
    }>;
    listResearchGenerationDrafts(user: CurrentUser): Promise<{
        items: {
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
        }[];
        total: number;
    }>;
    patchResearchGenerationDraft(user: CurrentUser, id: string, body: UpdateClientAiDraftDto): Promise<{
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
    }>;
    updateResearchGenerationDraft(user: CurrentUser, id: string, body: UpdateClientAiDraftDto): Promise<{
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
    }>;
    approveResearchGenerationDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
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
    rejectResearchGenerationDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteResearchGenerationDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    deleteResearchGenerationDraft(user: CurrentUser, id: string): Promise<{
        id: string;
        success: boolean;
    }>;
    listProductServiceGenerationSources(user: CurrentUser): Promise<{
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
    createProductServiceGenerationTask(user: CurrentUser, body: CreateClientProductServiceGenerationDto): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    getProductServiceGenerationTask(user: CurrentUser, id: string): Promise<{
        createTime: string;
        drafts?: {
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
        }[];
        errorMessage: null | string;
        finishedAt: null | string;
        id: string;
        inputSnapshot: Record<string, unknown>;
        result: {
            confidence: null | string;
            id: string;
            scene: string;
            status: string;
            structuredResult: Record<string, unknown>;
            summary: null | string;
        } | null;
        resultId: null | string;
        scene: string;
        status: string;
        updateTime: string;
    }>;
    listProductServiceGenerationDrafts(user: CurrentUser): Promise<{
        items: {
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
        }[];
        total: number;
    }>;
    patchProductServiceGenerationDraft(user: CurrentUser, id: string, body: UpdateClientAiDraftDto): Promise<{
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
    }>;
    updateProductServiceGenerationDraft(user: CurrentUser, id: string, body: UpdateClientAiDraftDto): Promise<{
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
    }>;
    duplicateProductServiceGenerationDraft(user: CurrentUser, id: string): Promise<{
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
    }>;
    deleteProductServiceGenerationDraft(user: CurrentUser, id: string): Promise<{
        id: string;
        success: boolean;
    }>;
    approveProductServiceGenerationDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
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
    rejectProductServiceGenerationDrafts(user: CurrentUser, body: ApproveClientAiDraftsDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    getGaoxinDocumentPackage(user: CurrentUser): Promise<{
        drafts: {
            content: string;
            fileClass: number;
            key: string;
            missingEvidence: string[];
            recommended: boolean;
            scoreItem: string;
            scoreMax: number;
            title: string;
        }[];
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
    }>;
    adoptGaoxinDocumentPackage(user: CurrentUser, body: AdoptClientGaoxinDocumentPackageDto): Promise<{
        savedItems: Record<string, unknown>[];
        skippedItems: {
            key: string;
            title: string;
        }[];
        summary: string;
    }>;
    listEnterpriseRecords(user: CurrentUser, moduleKey: string, tabKey: string): Promise<{
        items: Record<string, unknown>[];
        total: number;
    }>;
    previewEnterpriseRecordFile(user: CurrentUser, moduleKey: string, tabKey: string, id: string, filePath: string, response: Response): Promise<void>;
    uploadEnterpriseMedia(user: CurrentUser, files: StoredUploadFile[] | undefined): Promise<{
        name: string;
        path: string;
        size: number;
    }[]>;
    previewEnterpriseMediaFile(user: CurrentUser, type: string, id: string, filePath: string, response: Response): Promise<void>;
    createEnterpriseRecord(user: CurrentUser, moduleKey: string, tabKey: string, body: SaveClientEnterpriseRecordDto): Promise<Record<string, unknown>>;
    updateEnterpriseRecord(user: CurrentUser, moduleKey: string, tabKey: string, id: string, body: SaveClientEnterpriseRecordDto): Promise<Record<string, unknown>>;
    deleteEnterpriseRecord(user: CurrentUser, moduleKey: string, tabKey: string, id: string): Promise<{
        success: boolean;
    }>;
    clearEnterpriseRecordsByTab(user: CurrentUser, moduleKey: string, tabKey: string): Promise<{
        clearedCount: number;
        moduleKey: string;
        success: boolean;
        tabKey: string;
    }>;
    clearEnterpriseRecordsByModule(user: CurrentUser, moduleKey: string): Promise<{
        clearedCount: number;
        moduleKey: string;
        results: {
            clearedCount: number;
            tabKey: string;
        }[];
        success: boolean;
    }>;
    listEnterpriseCertificates(user: CurrentUser): Promise<{
        items: Record<string, unknown>[];
        total: number;
    }>;
    createEnterpriseCertificate(user: CurrentUser, data: Record<string, unknown>): Promise<Record<string, unknown>>;
    deleteEnterpriseCertificate(user: CurrentUser, id: string): Promise<{
        success: boolean;
    }>;
    batchDeleteEnterpriseCertificates(user: CurrentUser, ids?: Array<number | string>): Promise<{
        success: boolean;
    }>;
    listEnterprisePhotos(user: CurrentUser): Promise<{
        items: Record<string, unknown>[];
        total: number;
    }>;
    getEnterprisePhotoStats(user: CurrentUser): Promise<{
        equipment: number;
        product: number;
        site: number;
        total: number;
        training: number;
    }>;
    createEnterprisePhoto(user: CurrentUser, data: Record<string, unknown>): Promise<Record<string, unknown>>;
    deleteEnterprisePhoto(user: CurrentUser, id: string): Promise<{
        success: boolean;
    }>;
    listEnterpriseAccounts(user: CurrentUser): Promise<Record<string, unknown>[]>;
    getEnterpriseAccount(user: CurrentUser, id: string): Promise<Record<string, unknown> | null>;
    createEnterpriseAccount(user: CurrentUser, data: Record<string, unknown>): Promise<Record<string, unknown>>;
    updateEnterpriseAccount(user: CurrentUser, id: string, data: Record<string, unknown>): Promise<Record<string, unknown>>;
    deleteEnterpriseAccount(user: CurrentUser, id: string): Promise<{
        success: boolean;
    }>;
}
export {};
