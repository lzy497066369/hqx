import type { Response } from 'express';
import type { CurrentUser } from '../../../common/interfaces/current-user.interface';
import type { EnterpriseInput } from '../profile/dto';
import { EnterpriseWorkspaceContactDto, EnterpriseWorkspaceDeclarationReviewDto, EnterpriseWorkspaceEmployeeDto, EnterpriseWorkspaceFinancialRecordDto, EnterpriseWorkspaceTaxAuditDto, EnterpriseWorkspaceIntellectualPropertyDto, EnterpriseWorkspaceResearchProjectDto, EnterpriseWorkspaceProductServiceDto, EnterpriseWorkspaceTransformationDto, EnterpriseWorkspaceAccountDto, EnterpriseWorkspaceCertificateDto, EnterpriseWorkspaceBatchDeleteDto, EnterpriseWorkspaceContractDto, EnterpriseWorkspaceDocumentDto, EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto, EnterpriseWorkspaceInvoiceDto, EnterpriseWorkspaceDeclarationDraftDto, EnterpriseWorkspaceBasicProfileDto } from './dto';
import { EnterpriseWorkspacePhotoDto } from './photo.dto';
import { EnterpriseWorkspaceService } from './workspace.service';
type StoredUploadFile = {
    filename: string;
    originalname: string;
    path?: string;
    size: number;
};
export declare class EnterpriseWorkspaceController {
    private readonly enterpriseWorkspaceService;
    constructor(enterpriseWorkspaceService: EnterpriseWorkspaceService);
    getOverview(currentUser: CurrentUser): Promise<{
        evidenceChainBreaks: number;
        expiringDeclarations: number;
        incompleteProfiles: number;
        materialPending: number;
        reviewingDeclarations: number;
        totalEnterprises: number;
    }>;
    getMaterialLedger(currentUser: CurrentUser, query: Record<string, string | string[] | undefined>): Promise<{
        items: {
            enterpriseId: string;
            enterpriseName: string;
            id: string;
            summary: string | null;
            title: string;
            type: "account" | "certificate" | "contract" | "document" | "employee" | "finance" | "photo" | "intellectual_property" | "research_project" | "product_service" | "transformation" | "invoice";
            updatedAt: Date;
        }[];
        page: number;
        pageSize: number;
        total: number;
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
    downloadMaterialTemplate(templateId: string, response: Response): Promise<void>;
    getEnterpriseMaterials(user: CurrentUser, enterpriseId: string): Promise<{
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
    previewEnterpriseMaterial(user: CurrentUser, enterpriseId: string, materialId: string, response: Response): Promise<void>;
    getEnterpriseMaterialErrors(user: CurrentUser, enterpriseId: string, materialId: string): Promise<{
        fieldName: string | null;
        id: string;
        message: string;
        rawValue: string | null;
        rowNumber: number | null;
        sheetName: string | null;
        suggestion: string | null;
    }[]>;
    previewEnterpriseAttachment(user: CurrentUser, enterpriseId: string, attachmentType: 'certificate' | 'contract' | 'document' | 'employee' | 'intellectual_property' | 'photo' | 'tax-audit', recordId: string, filePath: string, response: Response): Promise<void>;
    uploadEnterpriseMaterial(user: CurrentUser, enterpriseId: string, templateId: string, file: StoredUploadFile | undefined): Promise<{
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
    listDeclarationLedger(currentUser: CurrentUser, query: Record<string, string | string[] | undefined>): Promise<{
        items: {
            enterpriseId: string;
            enterpriseName: string;
            currentNodeName: string | null;
            deadline: Date | null;
            id: string;
            missingMaterialCount: number;
            progress: number;
            projectId: string;
            projectName: string;
            rejectedReason: string | null;
            status: string;
            updatedAt: Date;
        }[];
        page: number;
        pageSize: number;
        total: number;
    }>;
    getSummary(currentUser: CurrentUser, enterpriseId: string): Promise<{
        declarations: {
            currentNodeName: string | null;
            deadline: Date | null;
            id: string;
            missingMaterialCount: number;
            progress: number;
            projectName: string;
            rejectedReason: string | null;
            status: string;
            updatedAt: Date;
        }[];
        financeTrend: {
            highTechIncome: number | null;
            rdExpense: number | null;
            xxsr: number | null;
            year: string | null;
        }[];
        highTechIndicators: {
            financialYears: number;
            intellectualPropertyCount: number;
            productServiceCount: number;
            researchEmployeeCount: number;
            researchProjectCount: number;
            transformationCount: number;
        };
        metrics: {
            activeDeclarations: number;
            attachmentRecords: number;
            completenessRate: number;
            completedModules: number;
            healthScore: number;
            totalModules: number;
        };
        moduleStats: {
            attachmentCount: number;
            isCompleted: boolean;
            itemName: string;
            missingFields: string[];
            moduleKey: string;
            moduleName: string;
            recordCount: number;
            score: number;
            tabKey: string;
        }[];
        profile: {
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
        };
        recentMaterials: {
            errorCount: number;
            fileName: string | null;
            id: string;
            status: string;
            templateName: string | null;
            updatedAt: Date;
        }[];
        recentOperations: {
            action: string;
            createdAt: Date;
            id: string;
            module: string;
            operatorName: string;
            success: boolean;
        }[];
        risks: {
            code: string;
            description: string;
            level: "high" | "low" | "medium";
            title: string;
        }[];
    }>;
    getEvidenceChain(currentUser: CurrentUser, enterpriseId: string): Promise<{
        breaks: {
            code: string;
            description: string;
            nodeId: string;
            nodeName: string;
            nodeType: "intellectual_property" | "research_project" | "product_service" | "transformation";
            routeName: string;
            severity: "high" | "medium";
            title: string;
        }[];
        nodes: {
            code: string;
            id: string;
            links: Partial<Record<"intellectual_property" | "research_project" | "product_service" | "transformation", string[]>>;
            name: string;
            type: "intellectual_property" | "research_project" | "product_service" | "transformation";
        }[];
        stats: {
            breakCount: number;
            connectedNodeCount: number;
            intellectualPropertyCount: number;
            productServiceCount: number;
            researchProjectCount: number;
            transformationCount: number;
        };
    }>;
    listTodos(user: CurrentUser, enterpriseId: string): Promise<{
        description: string;
        key: string;
        level: "high" | "low" | "medium";
        routeName: string;
        title: string;
    }[]>;
    listDeclarations(user: CurrentUser, enterpriseId: string): Promise<{
        currentNodeName: string | null;
        deadline: Date | null;
        id: string;
        missingMaterialCount: number;
        progress: number;
        projectId: string;
        projectName: string;
        rejectedReason: string | null;
        status: string;
        updatedAt: Date;
    }[]>;
    getDeclarationDetail(user: CurrentUser, enterpriseId: string, declarationId: string): Promise<{
        matchedScheme: {
            id: string;
            name: string;
            version: string;
        } | null;
        missingMaterialCount: number;
        configuration: {
            flow: {
                nodes: {
                    executionStatus: "pending" | "unconfigured" | "overdue" | "in_progress";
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
                    qualificationStatus: "eligible" | "ineligible";
                    code?: string;
                    description?: string;
                    name?: string;
                    qualificationPresetIds?: string[];
                    role?: string;
                    timeRule?: Record<string, unknown>;
                    type?: string;
                }[];
                preset: {
                    description: string | null;
                    id: string;
                    name: string;
                    version: string;
                } | null;
                template: Record<string, unknown>;
            } | {
                nodes: {
                    executionStatus: "pending" | "unconfigured" | "overdue" | "in_progress";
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
                    qualificationStatus: "eligible" | "ineligible";
                    code?: string;
                    description?: string;
                    name?: string;
                    qualificationPresetIds?: string[];
                    role?: string;
                    timeRule?: Record<string, unknown>;
                    type?: string;
                }[];
                preset: null;
                template: {};
            };
            qualification: {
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
                preset: {
                    description: string | null;
                    id: string;
                    name: string;
                    version: string;
                } | null;
            } | {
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
                preset: null;
            };
            material: {
                items: any[];
                preset: {
                    description: string | null;
                    id: string;
                    name: string;
                    version: string;
                } | null;
            };
            scheme: {
                id: string;
                name: string;
                version: string;
            };
            score: {
                preset: {
                    description: string | null;
                    id: string;
                    name: string;
                    version: string;
                } | null;
                rules: Record<string, unknown>;
            };
        } | {
            flow: {
                nodes: {
                    executionStatus: "pending" | "unconfigured" | "overdue" | "in_progress";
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
                    qualificationStatus: "eligible" | "ineligible";
                    code?: string;
                    description?: string;
                    name?: string;
                    qualificationPresetIds?: string[];
                    role?: string;
                    timeRule?: Record<string, unknown>;
                    type?: string;
                }[];
                preset: {
                    description: string | null;
                    id: string;
                    name: string;
                    version: string;
                } | null;
                template: Record<string, unknown>;
            } | {
                nodes: {
                    executionStatus: "pending" | "unconfigured" | "overdue" | "in_progress";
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
                    qualificationStatus: "eligible" | "ineligible";
                    code?: string;
                    description?: string;
                    name?: string;
                    qualificationPresetIds?: string[];
                    role?: string;
                    timeRule?: Record<string, unknown>;
                    type?: string;
                }[];
                preset: null;
                template: {};
            };
            qualification: {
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
                preset: {
                    description: string | null;
                    id: string;
                    name: string;
                    version: string;
                } | null;
            } | {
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
                preset: null;
            };
            material: {
                items: any[];
                preset: null;
            };
            scheme: {
                id: string;
                name: string;
                version: string;
            } | null;
            score: {
                preset: null;
                rules: {};
            };
        };
        flowHistory: {
            at: string | null;
            from: string | null;
            reason: string | null;
            to: string | null;
        }[];
        flowTemplate: {
            nodes: {
                executionStatus: "pending" | "unconfigured" | "overdue" | "in_progress";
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
                qualificationStatus: "eligible" | "ineligible";
                code?: string;
                description?: string;
                name?: string;
                qualificationPresetIds?: string[];
                role?: string;
                timeRule?: Record<string, unknown>;
                type?: string;
            }[];
        };
        gaoxinScore: {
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
        } | null;
        qualification: {
            missing: string[];
            status: "eligible" | "ineligible";
        };
        materialCheck: {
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
        };
        currentNodeName: string | null;
        deadline: Date | null;
        id: string;
        progress: number;
        projectId: string;
        projectName: string;
        rejectedReason: string | null;
        status: string;
        updatedAt: Date;
    }>;
    listCandidateProjects(user: CurrentUser, enterpriseId: string): Promise<{
        canCreate: boolean;
        deadline: Date;
        existingDeclarationId: string | null;
        id: string;
        name: string;
        policyFileIds: string[];
        policyCount: number;
        policyType: string | null;
        qualificationMissing: string[];
        scheme: {
            id: string;
            name: string;
            version: string;
        } | null;
    }[]>;
    createDeclarationDraft(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceDeclarationDraftDto): Promise<{
        currentNodeName: string | null;
        deadline: Date | null;
        id: string;
        missingMaterialCount: number;
        progress: number;
        projectId: string;
        projectName: string;
        rejectedReason: string | null;
        status: string;
        updatedAt: Date;
    }>;
    submitDeclarationForReview(user: CurrentUser, enterpriseId: string, declarationId: string): Promise<{
        currentNodeName: string | null;
        deadline: Date | null;
        id: string;
        missingMaterialCount: number;
        progress: number;
        projectId: string;
        projectName: string;
        rejectedReason: string | null;
        status: string;
        updatedAt: Date;
    }>;
    getProfile(currentUser: CurrentUser, enterpriseId: string): Promise<{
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
    reviewDeclaration(user: CurrentUser, enterpriseId: string, declarationId: string, body: EnterpriseWorkspaceDeclarationReviewDto): Promise<{
        currentNodeName: string | null;
        deadline: Date | null;
        id: string;
        missingMaterialCount: number;
        progress: number;
        projectName: string;
        rejectedReason: string | null;
        status: string;
        updatedAt: Date;
    }>;
    updateProfile(currentUser: CurrentUser, enterpriseId: string, body: EnterpriseInput): Promise<{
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
    getBasicProfile(currentUser: CurrentUser, enterpriseId: string): Promise<{
        address: string | null;
        companyIntro: string | null;
        companyName: string;
        contactEmail: string | null | undefined;
        contactFax: string | null;
        contactIdCard: string | null;
        contactMobile: string | null;
        contactName: string;
        contactPhone: string | null | undefined;
        isInvest: 0 | 1 | null;
        isIpo: 0 | 1 | null;
        legalPersonIdCard: string | null;
        legalPersonName: string | null;
        legalPersonPhone: string | null;
        listedCode: string | null;
        mainAreas: string[];
        province: string | null;
        city: string | null;
        district: string | null;
        registerCapital: number | null;
        registerDate: string;
        registerType: string | null;
        shareholders: {
            citizenType: 1 | 2 | 3 | null;
            id: string;
            idCard: string | null;
            investMoney: number | null;
            name: string;
        }[];
        taxId: string;
        technologyArea: string | null;
        vcAmount: number | null;
        zipCode: string | null;
    }>;
    updateBasicProfile(currentUser: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceBasicProfileDto): Promise<{
        address: string | null;
        companyIntro: string | null;
        companyName: string;
        contactEmail: string | null | undefined;
        contactFax: string | null;
        contactIdCard: string | null;
        contactMobile: string | null;
        contactName: string;
        contactPhone: string | null | undefined;
        isInvest: 0 | 1 | null;
        isIpo: 0 | 1 | null;
        legalPersonIdCard: string | null;
        legalPersonName: string | null;
        legalPersonPhone: string | null;
        listedCode: string | null;
        mainAreas: string[];
        province: string | null;
        city: string | null;
        district: string | null;
        registerCapital: number | null;
        registerDate: string;
        registerType: string | null;
        shareholders: {
            citizenType: 1 | 2 | 3 | null;
            id: string;
            idCard: string | null;
            investMoney: number | null;
            name: string;
        }[];
        taxId: string;
        technologyArea: string | null;
        vcAmount: number | null;
        zipCode: string | null;
    }>;
    listContacts(currentUser: CurrentUser, enterpriseId: string): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }[]>;
    createContact(currentUser: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceContactDto): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }>;
    updateContact(currentUser: CurrentUser, enterpriseId: string, contactId: string, body: EnterpriseWorkspaceContactDto): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }>;
    removeContact(currentUser: CurrentUser, enterpriseId: string, contactId: string): Promise<null>;
    listFinancialRecords(currentUser: CurrentUser, enterpriseId: string, includeDeleted?: string): Promise<{
        fz: number | null;
        fzl: string | null;
        highTechIncome: number | null;
        id: string;
        lrTotal: number | null;
        mainBusinessIncome: number | null;
        netAssets: number | null;
        netProfit: number | null;
        q: number | null;
        rdDepreciation: number | null;
        rdDesignFee: number | null;
        rdDirectInput: number | null;
        rdEntrustedDevelopment: number | null;
        rdEquipmentDebuggingFee: number | null;
        rdExpense: number | null;
        rdIntangibleAmortization: number | null;
        rdOtherExpense: number | null;
        rdPersonnelCost: number | null;
        remark: string | null;
        status: number;
        totalRevenue: number | null;
        xxsr: number | null;
        year: string | null;
        zxc: number | null;
    }[]>;
    listTaxAudits(currentUser: CurrentUser, enterpriseId: string, includeDeleted?: string): Promise<{
        fileClass: number | null;
        filePath: string | null;
        id: string;
        remark: string | null;
        status: number;
        taxCategory: string | null;
        year: string | null;
    }[]>;
    uploadFinanceAiParseFiles(user: CurrentUser, enterpriseId: string, files: StoredUploadFile[] | undefined): Promise<{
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
    listFinanceAiParseDrafts(user: CurrentUser, enterpriseId: string): Promise<{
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
    approveFinanceAiParseDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: string[];
    }): Promise<{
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
    updateFinanceAiParseDraft(user: CurrentUser, enterpriseId: string, draftId: string, body: {
        data?: Record<string, unknown>;
    }): Promise<{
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
    rejectFinanceAiParseDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: string[];
    }): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryFinanceAiParseDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: string[];
    }): Promise<{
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
        total: number;
    }>;
    removeFinanceAiParseDraft(user: CurrentUser, enterpriseId: string, draftId: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    listEmployees(user: CurrentUser, enterpriseId: string, query: Record<string, string | string[] | undefined>): Promise<{
        items: {
            annualWorkDays: number | null;
            department: string | null;
            educationFile: string | null;
            entryDate: string | null;
            id: string;
            idCard: string | null;
            isActive: boolean;
            isKjyf: boolean;
            laborContractFile: string | null;
            position: string | null;
            rdProjects: string | null;
            remark: string | null;
            socialSecurityFile: string | null;
            titleFile: string | null;
            ygFiles: string | null;
            ygLx: number | null;
            ygLxgg: boolean;
            ygName: string | null;
            ygNl: number | null;
            ygQr: boolean;
            ygSex: number | null;
            ygWj: boolean;
            ygXl: number | null;
            ygZc: number | null;
        }[];
        page: number;
        pageSize: number;
        stats: {
            activeCount: number;
            researchCount: number;
            total: number;
        };
        total: number;
    }>;
    downloadEmployeeImportTemplate(user: CurrentUser, enterpriseId: string, response: Response): Promise<void>;
    exportEmployees(user: CurrentUser, enterpriseId: string, response: Response): Promise<void>;
    previewEmployeeImport(user: CurrentUser, enterpriseId: string, files: StoredUploadFile[] | undefined): Promise<{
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
    confirmEmployeeImport(user: CurrentUser, enterpriseId: string, body: {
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
    uploadEmployeeAttachment(user: CurrentUser, enterpriseId: string, file: StoredUploadFile | undefined): Promise<{
        path: string;
    }>;
    uploadArchiveAttachment(user: CurrentUser, enterpriseId: string, file: StoredUploadFile | undefined): Promise<{
        path: string;
    }>;
    uploadContractRecognitionPdfs(user: CurrentUser, enterpriseId: string, files: StoredUploadFile[] | undefined): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listContractRecognitionDrafts(user: CurrentUser, enterpriseId: string): Promise<{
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
    approveContractRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    updateContractRecognitionDraft(user: CurrentUser, enterpriseId: string, draftId: string, body: {
        data?: Record<string, unknown>;
    }): Promise<{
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
    rejectContractRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryContractRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    removeContractRecognitionDraft(user: CurrentUser, enterpriseId: string, draftId: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    uploadInvoiceRecognitionPdfs(user: CurrentUser, enterpriseId: string, files: StoredUploadFile[] | undefined): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listInvoiceRecognitionDrafts(user: CurrentUser, enterpriseId: string): Promise<{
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
    approveInvoiceRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    updateInvoiceRecognitionDraft(user: CurrentUser, enterpriseId: string, draftId: string, body: {
        data?: Record<string, unknown>;
    }): Promise<{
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
    rejectInvoiceRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryInvoiceRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    removeInvoiceRecognitionDraft(user: CurrentUser, enterpriseId: string, draftId: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    createEmployee(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceEmployeeDto): Promise<{
        annualWorkDays: number | null;
        department: string | null;
        educationFile: string | null;
        entryDate: string | null;
        id: string;
        idCard: string | null;
        isActive: boolean;
        isKjyf: boolean;
        laborContractFile: string | null;
        position: string | null;
        rdProjects: string | null;
        remark: string | null;
        socialSecurityFile: string | null;
        titleFile: string | null;
        ygFiles: string | null;
        ygLx: number | null;
        ygLxgg: boolean;
        ygName: string | null;
        ygNl: number | null;
        ygQr: boolean;
        ygSex: number | null;
        ygWj: boolean;
        ygXl: number | null;
        ygZc: number | null;
    }>;
    updateEmployee(user: CurrentUser, enterpriseId: string, employeeId: string, body: EnterpriseWorkspaceEmployeeDto): Promise<{
        annualWorkDays: number | null;
        department: string | null;
        educationFile: string | null;
        entryDate: string | null;
        id: string;
        idCard: string | null;
        isActive: boolean;
        isKjyf: boolean;
        laborContractFile: string | null;
        position: string | null;
        rdProjects: string | null;
        remark: string | null;
        socialSecurityFile: string | null;
        titleFile: string | null;
        ygFiles: string | null;
        ygLx: number | null;
        ygLxgg: boolean;
        ygName: string | null;
        ygNl: number | null;
        ygQr: boolean;
        ygSex: number | null;
        ygWj: boolean;
        ygXl: number | null;
        ygZc: number | null;
    }>;
    removeEmployee(user: CurrentUser, enterpriseId: string, employeeId: string): Promise<null>;
    listIntellectualProperties(user: CurrentUser, enterpriseId: string): Promise<{
        items: {
            advancedDegree: string | null;
            applyDate: string | null;
            authorizeDate: string | null;
            id: string;
            inventor: string | null;
            ipCode: string | null;
            ipLevel: string | null;
            isCoreIp: boolean;
            obtainMethod: string | null;
            relatedPsIds: string[];
            relatedRdIds: string[];
            relatedTransformationIds: string[];
            remark: string | null;
            rightHolder: string | null;
            softWorkFile: string | null;
            softWorkName: string | null;
            softWorkNum: string | null;
            softWorkStatus: number | null;
            softWorkType: number | null;
            supportEffect: string | null;
        }[];
        stats: {
            coreCount: number;
            grantedCount: number;
            total: number;
        };
    }>;
    uploadIpRecognitionPdfs(user: CurrentUser, enterpriseId: string, files: StoredUploadFile[] | undefined): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listIpRecognitionDrafts(user: CurrentUser, enterpriseId: string): Promise<{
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
    listAiTasks(user: CurrentUser, enterpriseId: string): Promise<{
        items: {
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
        }[];
        total: number;
    }>;
    removeAiTask(user: CurrentUser, enterpriseId: string, taskId: string): Promise<{
        taskId: string;
        success: boolean;
    }>;
    approveIpRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    updateIpRecognitionDraft(user: CurrentUser, enterpriseId: string, draftId: string, body: {
        data?: Record<string, unknown>;
    }): Promise<{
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
    rejectIpRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryIpRecognitionDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    removeIpRecognitionDraft(user: CurrentUser, enterpriseId: string, draftId: string): Promise<{
        draftId: string;
        success: boolean;
    }>;
    createTransformationGenerationTask(user: CurrentUser, enterpriseId: string, body: {
        businessMode?: 'auto' | 'mixed' | 'product' | 'service';
        ipIds?: string[];
        targetCount?: number;
    }): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listTransformationGenerationDrafts(user: CurrentUser, enterpriseId: string): Promise<{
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
    approveTransformationGenerationDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    createResearchAutoMatchTask(user: CurrentUser, enterpriseId: string, body: {
        ipIds?: string[];
        targetCount?: number;
    }): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
        warning: string | null;
    }>;
    listResearchGenerationDrafts(user: CurrentUser, enterpriseId: string): Promise<{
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
    approveResearchGenerationDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    deleteResearchGenerationDrafts(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceBatchDeleteDto): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    createProductServiceGenerationTask(user: CurrentUser, enterpriseId: string, body: {
        businessMode?: 'auto' | 'mixed' | 'product' | 'service';
        includeExisting?: boolean;
        rdIds?: string[];
        targetCount?: number;
    }): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listProductServiceGenerationDrafts(user: CurrentUser, enterpriseId: string): Promise<{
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
    approveProductServiceGenerationDrafts(user: CurrentUser, enterpriseId: string, body: {
        ids?: Array<number | string>;
    }): Promise<{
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
    createIntellectualProperty(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceIntellectualPropertyDto): Promise<{
        advancedDegree: string | null;
        applyDate: string | null;
        authorizeDate: string | null;
        id: string;
        inventor: string | null;
        ipCode: string | null;
        ipLevel: string | null;
        isCoreIp: boolean;
        obtainMethod: string | null;
        relatedPsIds: string[];
        relatedRdIds: string[];
        relatedTransformationIds: string[];
        remark: string | null;
        rightHolder: string | null;
        softWorkFile: string | null;
        softWorkName: string | null;
        softWorkNum: string | null;
        softWorkStatus: number | null;
        softWorkType: number | null;
        supportEffect: string | null;
    }>;
    clearPropertyResearchData(user: CurrentUser, enterpriseId: string): Promise<{
        draftCount: number;
        materialCount: number;
        recordCount: number;
        total: number;
    }>;
    previewIntellectualPropertySourceFile(user: CurrentUser, enterpriseId: string, propertyId: string, response: Response): Promise<void>;
    updateIntellectualProperty(user: CurrentUser, enterpriseId: string, propertyId: string, body: EnterpriseWorkspaceIntellectualPropertyDto): Promise<{
        advancedDegree: string | null;
        applyDate: string | null;
        authorizeDate: string | null;
        id: string;
        inventor: string | null;
        ipCode: string | null;
        ipLevel: string | null;
        isCoreIp: boolean;
        obtainMethod: string | null;
        relatedPsIds: string[];
        relatedRdIds: string[];
        relatedTransformationIds: string[];
        remark: string | null;
        rightHolder: string | null;
        softWorkFile: string | null;
        softWorkName: string | null;
        softWorkNum: string | null;
        softWorkStatus: number | null;
        softWorkType: number | null;
        supportEffect: string | null;
    }>;
    removeIntellectualProperty(user: CurrentUser, enterpriseId: string, propertyId: string): Promise<null>;
    listResearchProjects(user: CurrentUser, enterpriseId: string): Promise<{
        coreTechnology: string | null;
        endDate: string | null;
        fundAmount: string | null;
        fundSource: number | null;
        id: string;
        initDate: string | null;
        innovationPoints: string | null;
        kyProjectDes: string | null;
        kyProjectLeader: string | null;
        kyProjectName: string | null;
        kyProjectNum: string | null;
        kyProjectStatus: number | null;
        lxbgFile: string | null;
        projectType: string | null;
        rdBudget: string | null;
        rdExpenseTotal: string | null;
        rdOrganizationMethod: string | null;
        relatedIpIds: string[];
        relatedPsIds: string[];
        relatedTransformationIds: string[];
        remark: string | null;
        stageResult: string | null;
    }[]>;
    createResearchProject(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceResearchProjectDto): Promise<{
        coreTechnology: string | null;
        endDate: string | null;
        fundAmount: string | null;
        fundSource: number | null;
        id: string;
        initDate: string | null;
        innovationPoints: string | null;
        kyProjectDes: string | null;
        kyProjectLeader: string | null;
        kyProjectName: string | null;
        kyProjectNum: string | null;
        kyProjectStatus: number | null;
        lxbgFile: string | null;
        projectType: string | null;
        rdBudget: string | null;
        rdExpenseTotal: string | null;
        rdOrganizationMethod: string | null;
        relatedIpIds: string[];
        relatedPsIds: string[];
        relatedTransformationIds: string[];
        remark: string | null;
        stageResult: string | null;
    }>;
    updateResearchProject(user: CurrentUser, enterpriseId: string, propertyId: string, body: EnterpriseWorkspaceResearchProjectDto): Promise<{
        coreTechnology: string | null;
        endDate: string | null;
        fundAmount: string | null;
        fundSource: number | null;
        id: string;
        initDate: string | null;
        innovationPoints: string | null;
        kyProjectDes: string | null;
        kyProjectLeader: string | null;
        kyProjectName: string | null;
        kyProjectNum: string | null;
        kyProjectStatus: number | null;
        lxbgFile: string | null;
        projectType: string | null;
        rdBudget: string | null;
        rdExpenseTotal: string | null;
        rdOrganizationMethod: string | null;
        relatedIpIds: string[];
        relatedPsIds: string[];
        relatedTransformationIds: string[];
        remark: string | null;
        stageResult: string | null;
    }>;
    removeResearchProject(user: CurrentUser, enterpriseId: string, propertyId: string): Promise<null>;
    listProductServices(user: CurrentUser, enterpriseId: string): Promise<{
        competitiveAdvantage: string | null;
        highTechIncome: string | null;
        id: string;
        lastYearIncome: string | null;
        proofFiles: string | null;
        psCode: string | null;
        psName: string | null;
        relatedContractIds: string[];
        relatedInvoiceIds: string[];
        relatedIpIds: string[];
        relatedRdIds: string[];
        relatedTransformationIds: string[];
        remark: string | null;
        techDescription: string | null;
        techField: string | null;
        techIndex: string | null;
        techSource: string | null;
    }[]>;
    createProductService(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceProductServiceDto): Promise<{
        competitiveAdvantage: string | null;
        highTechIncome: string | null;
        id: string;
        lastYearIncome: string | null;
        proofFiles: string | null;
        psCode: string | null;
        psName: string | null;
        relatedContractIds: string[];
        relatedInvoiceIds: string[];
        relatedIpIds: string[];
        relatedRdIds: string[];
        relatedTransformationIds: string[];
        remark: string | null;
        techDescription: string | null;
        techField: string | null;
        techIndex: string | null;
        techSource: string | null;
    }>;
    updateProductService(user: CurrentUser, enterpriseId: string, propertyId: string, body: EnterpriseWorkspaceProductServiceDto): Promise<{
        competitiveAdvantage: string | null;
        highTechIncome: string | null;
        id: string;
        lastYearIncome: string | null;
        proofFiles: string | null;
        psCode: string | null;
        psName: string | null;
        relatedContractIds: string[];
        relatedInvoiceIds: string[];
        relatedIpIds: string[];
        relatedRdIds: string[];
        relatedTransformationIds: string[];
        remark: string | null;
        techDescription: string | null;
        techField: string | null;
        techIndex: string | null;
        techSource: string | null;
    }>;
    removeProductService(user: CurrentUser, enterpriseId: string, propertyId: string): Promise<null>;
    listTransformations(user: CurrentUser, enterpriseId: string): Promise<{
        applicationScene: string | null;
        customerName: string | null;
        id: string;
        proofFiles: string | null;
        relatedContractIds: string[];
        relatedInvoiceIds: string[];
        relatedIpIds: string[];
        relatedPsIds: string[];
        relatedRdIds: string[];
        remark: string | null;
        transformationCode: string | null;
        transformationIncome: string | null;
        transformationMethod: string | null;
        transformationName: string | null;
    }[]>;
    createTransformation(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceTransformationDto): Promise<{
        applicationScene: string | null;
        customerName: string | null;
        id: string;
        proofFiles: string | null;
        relatedContractIds: string[];
        relatedInvoiceIds: string[];
        relatedIpIds: string[];
        relatedPsIds: string[];
        relatedRdIds: string[];
        remark: string | null;
        transformationCode: string | null;
        transformationIncome: string | null;
        transformationMethod: string | null;
        transformationName: string | null;
    }>;
    updateTransformation(user: CurrentUser, enterpriseId: string, propertyId: string, body: EnterpriseWorkspaceTransformationDto): Promise<{
        applicationScene: string | null;
        customerName: string | null;
        id: string;
        proofFiles: string | null;
        relatedContractIds: string[];
        relatedInvoiceIds: string[];
        relatedIpIds: string[];
        relatedPsIds: string[];
        relatedRdIds: string[];
        remark: string | null;
        transformationCode: string | null;
        transformationIncome: string | null;
        transformationMethod: string | null;
        transformationName: string | null;
    }>;
    removeTransformation(user: CurrentUser, enterpriseId: string, propertyId: string): Promise<null>;
    listArchiveRecords(user: CurrentUser, enterpriseId: string): Promise<{
        accounts: {
            bEmail: string | null;
            bPhone: string | null;
            charge: string | null;
            endDate: string | null;
            gsbm: string | null;
            hasPassword: boolean;
            id: string;
            ptName: string | null;
            ptUrl: string | null;
            remark: string | null;
            zhNumber: string | null;
            zhStatus: number | null;
            zhType: number | null;
        }[];
        certificates: {
            id: string;
            qualificationCode: string | null;
            validUntil: string | null;
            zsClass: number | null;
            zsName: string | null;
            zsPath: string | null;
        }[];
        contracts: {
            endDate: string | null;
            htDes: string | null;
            htMoney: string | null;
            htName: string | null;
            htNum: string | null;
            htPath: string | null;
            htStatus: number | null;
            id: string;
            khName: string | null;
            qdDate: string | null;
            startDate: string | null;
        }[];
        documents: {
            fileClass: number | null;
            filePath: string | null;
            fileRemark: string | null;
            fileStartDate: string | null;
            fileStatus: number | null;
            fileTitle: string | null;
            fileVersion: string | null;
            id: string;
        }[];
        invoices: {
            fpDate: string | null;
            fpMoney: string | null;
            fpNum: string | null;
            fpPath: string | null;
            fpStatus: number | null;
            htId: string | null;
            id: string;
            remark: string | null;
            zfDate: string | null;
        }[];
    }>;
    createContract(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceContractDto): Promise<{
        endDate: string | null;
        htDes: string | null;
        htMoney: string | null;
        htName: string | null;
        htNum: string | null;
        htPath: string | null;
        htStatus: number | null;
        id: string;
        khName: string | null;
        qdDate: string | null;
        startDate: string | null;
    }>;
    updateContract(user: CurrentUser, enterpriseId: string, recordId: string, body: EnterpriseWorkspaceContractDto): Promise<{
        endDate: string | null;
        htDes: string | null;
        htMoney: string | null;
        htName: string | null;
        htNum: string | null;
        htPath: string | null;
        htStatus: number | null;
        id: string;
        khName: string | null;
        qdDate: string | null;
        startDate: string | null;
    }>;
    removeContract(user: CurrentUser, enterpriseId: string, recordId: string): Promise<null>;
    createInvoice(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceInvoiceDto): Promise<{
        fpDate: string | null;
        fpMoney: string | null;
        fpNum: string | null;
        fpPath: string | null;
        fpStatus: number | null;
        htId: string | null;
        id: string;
        remark: string | null;
        zfDate: string | null;
    }>;
    updateInvoice(user: CurrentUser, enterpriseId: string, recordId: string, body: EnterpriseWorkspaceInvoiceDto): Promise<{
        fpDate: string | null;
        fpMoney: string | null;
        fpNum: string | null;
        fpPath: string | null;
        fpStatus: number | null;
        htId: string | null;
        id: string;
        remark: string | null;
        zfDate: string | null;
    }>;
    removeInvoice(user: CurrentUser, enterpriseId: string, recordId: string): Promise<null>;
    createDocument(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceDocumentDto): Promise<{
        fileClass: number | null;
        filePath: string | null;
        fileRemark: string | null;
        fileStartDate: string | null;
        fileStatus: number | null;
        fileTitle: string | null;
        fileVersion: string | null;
        id: string;
    }>;
    updateDocument(user: CurrentUser, enterpriseId: string, recordId: string, body: EnterpriseWorkspaceDocumentDto): Promise<{
        fileClass: number | null;
        filePath: string | null;
        fileRemark: string | null;
        fileStartDate: string | null;
        fileStatus: number | null;
        fileTitle: string | null;
        fileVersion: string | null;
        id: string;
    }>;
    removeDocument(user: CurrentUser, enterpriseId: string, recordId: string): Promise<null>;
    getGaoxinDocumentPackage(user: CurrentUser, enterpriseId: string): Promise<{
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
    adoptGaoxinDocumentPackage(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto): Promise<{
        savedItems: Record<string, unknown>[];
        skippedItems: {
            key: string;
            title: string;
        }[];
        summary: string;
    }>;
    createCertificate(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceCertificateDto): Promise<{
        id: string;
        qualificationCode: string | null;
        validUntil: string | null;
        zsClass: number | null;
        zsName: string | null;
        zsPath: string | null;
    }>;
    updateCertificate(user: CurrentUser, enterpriseId: string, recordId: string, body: EnterpriseWorkspaceCertificateDto): Promise<{
        id: string;
        qualificationCode: string | null;
        validUntil: string | null;
        zsClass: number | null;
        zsName: string | null;
        zsPath: string | null;
    }>;
    removeCertificate(user: CurrentUser, enterpriseId: string, recordId: string): Promise<null>;
    removeCertificates(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceBatchDeleteDto): Promise<{
        deletedCount: number;
    }>;
    createAccount(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceAccountDto): Promise<{
        bEmail: string | null;
        bPhone: string | null;
        charge: string | null;
        endDate: string | null;
        gsbm: string | null;
        hasPassword: boolean;
        id: string;
        ptName: string | null;
        ptUrl: string | null;
        remark: string | null;
        zhNumber: string | null;
        zhStatus: number | null;
        zhType: number | null;
    }>;
    updateAccount(user: CurrentUser, enterpriseId: string, recordId: string, body: EnterpriseWorkspaceAccountDto): Promise<{
        bEmail: string | null;
        bPhone: string | null;
        charge: string | null;
        endDate: string | null;
        gsbm: string | null;
        hasPassword: boolean;
        id: string;
        ptName: string | null;
        ptUrl: string | null;
        remark: string | null;
        zhNumber: string | null;
        zhStatus: number | null;
        zhType: number | null;
    }>;
    removeAccount(user: CurrentUser, enterpriseId: string, recordId: string): Promise<null>;
    listPhotos(user: CurrentUser, enterpriseId: string): Promise<{
        id: string;
        photoDes: string | null;
        photoFiles: string | null;
        photoStatus: number | null;
        photoTitle: string | null;
        psDate: string | null;
        updatedAt: Date;
    }[]>;
    createPhoto(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspacePhotoDto): Promise<{
        id: string;
        photoDes: string | null;
        photoFiles: string | null;
        photoStatus: number | null;
        photoTitle: string | null;
        psDate: string | null;
        updatedAt: Date;
    }>;
    updatePhoto(user: CurrentUser, enterpriseId: string, photoId: string, body: EnterpriseWorkspacePhotoDto): Promise<{
        id: string;
        photoDes: string | null;
        photoFiles: string | null;
        photoStatus: number | null;
        photoTitle: string | null;
        psDate: string | null;
        updatedAt: Date;
    }>;
    removePhoto(user: CurrentUser, enterpriseId: string, photoId: string): Promise<null>;
    createFinancialRecord(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceFinancialRecordDto): Promise<{
        fz: number | null;
        fzl: string | null;
        highTechIncome: number | null;
        id: string;
        lrTotal: number | null;
        mainBusinessIncome: number | null;
        netAssets: number | null;
        netProfit: number | null;
        q: number | null;
        rdDepreciation: number | null;
        rdDesignFee: number | null;
        rdDirectInput: number | null;
        rdEntrustedDevelopment: number | null;
        rdEquipmentDebuggingFee: number | null;
        rdExpense: number | null;
        rdIntangibleAmortization: number | null;
        rdOtherExpense: number | null;
        rdPersonnelCost: number | null;
        remark: string | null;
        status: number;
        totalRevenue: number | null;
        xxsr: number | null;
        year: string | null;
        zxc: number | null;
    }>;
    updateFinancialRecord(user: CurrentUser, enterpriseId: string, recordId: string, body: EnterpriseWorkspaceFinancialRecordDto): Promise<{
        fz: number | null;
        fzl: string | null;
        highTechIncome: number | null;
        id: string;
        lrTotal: number | null;
        mainBusinessIncome: number | null;
        netAssets: number | null;
        netProfit: number | null;
        q: number | null;
        rdDepreciation: number | null;
        rdDesignFee: number | null;
        rdDirectInput: number | null;
        rdEntrustedDevelopment: number | null;
        rdEquipmentDebuggingFee: number | null;
        rdExpense: number | null;
        rdIntangibleAmortization: number | null;
        rdOtherExpense: number | null;
        rdPersonnelCost: number | null;
        remark: string | null;
        status: number;
        totalRevenue: number | null;
        xxsr: number | null;
        year: string | null;
        zxc: number | null;
    }>;
    removeFinancialRecord(user: CurrentUser, enterpriseId: string, recordId: string): Promise<null>;
    restoreFinancialRecord(user: CurrentUser, enterpriseId: string, recordId: string): Promise<{
        fz: number | null;
        fzl: string | null;
        highTechIncome: number | null;
        id: string;
        lrTotal: number | null;
        mainBusinessIncome: number | null;
        netAssets: number | null;
        netProfit: number | null;
        q: number | null;
        rdDepreciation: number | null;
        rdDesignFee: number | null;
        rdDirectInput: number | null;
        rdEntrustedDevelopment: number | null;
        rdEquipmentDebuggingFee: number | null;
        rdExpense: number | null;
        rdIntangibleAmortization: number | null;
        rdOtherExpense: number | null;
        rdPersonnelCost: number | null;
        remark: string | null;
        status: number;
        totalRevenue: number | null;
        xxsr: number | null;
        year: string | null;
        zxc: number | null;
    }>;
    createTaxAudit(user: CurrentUser, enterpriseId: string, body: EnterpriseWorkspaceTaxAuditDto): Promise<{
        fileClass: number | null;
        filePath: string | null;
        id: string;
        remark: string | null;
        status: number;
        taxCategory: string | null;
        year: string | null;
    }>;
    updateTaxAudit(user: CurrentUser, enterpriseId: string, recordId: string, body: EnterpriseWorkspaceTaxAuditDto): Promise<{
        fileClass: number | null;
        filePath: string | null;
        id: string;
        remark: string | null;
        status: number;
        taxCategory: string | null;
        year: string | null;
    }>;
    removeTaxAudit(user: CurrentUser, enterpriseId: string, recordId: string): Promise<null>;
    restoreTaxAudit(user: CurrentUser, enterpriseId: string, recordId: string): Promise<{
        fileClass: number | null;
        filePath: string | null;
        id: string;
        remark: string | null;
        status: number;
        taxCategory: string | null;
        year: string | null;
    }>;
}
export {};
