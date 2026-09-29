import type { Response } from 'express';
import { Repository } from 'typeorm';
import type { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { ClientDeclarationEntity } from '../../../infrastructure/database/entities/client-declaration.entity';
import { EnterpriseProfileStatEntity } from '../../../infrastructure/database/entities/enterprise-profile-stat.entity';
import { EnterpriseProfileStatItemEntity } from '../../../infrastructure/database/entities/enterprise-profile-stat-item.entity';
import { EnterpriseContactEntity } from '../../../infrastructure/database/entities/enterprise-contact.entity';
import { EnterpriseBasicInfoEntity } from '../../../infrastructure/database/entities/enterprise-basic-info.entity';
import { EnterprisePersonEntity } from '../../../infrastructure/database/entities/enterprise-person.entity';
import { EnterpriseFinanceRecordEntity } from '../../../infrastructure/database/entities/enterprise-finance-record.entity';
import { EnterpriseEmployeeRecordEntity } from '../../../infrastructure/database/entities/enterprise-employee-record.entity';
import { EnterprisePropertyRecordEntity } from '../../../infrastructure/database/entities/enterprise-property-record.entity';
import { EnterpriseAccountRecordEntity } from '../../../infrastructure/database/entities/enterprise-account-record.entity';
import { EnterpriseCertificateRecordEntity } from '../../../infrastructure/database/entities/enterprise-certificate-record.entity';
import { EnterpriseContractRecordEntity } from '../../../infrastructure/database/entities/enterprise-contract-record.entity';
import { EnterpriseDocumentRecordEntity } from '../../../infrastructure/database/entities/enterprise-document-record.entity';
import { EnterprisePhotoRecordEntity } from '../../../infrastructure/database/entities/enterprise-photo-record.entity';
import { EnterpriseMaterialParseErrorEntity } from '../../../infrastructure/database/entities/enterprise-material-parse-error.entity';
import { EnterpriseMaterialEntity } from '../../../infrastructure/database/entities/enterprise-material.entity';
import { DeclarationMaterialCheckEntity } from '../../../infrastructure/database/entities/declaration-material-check.entity';
import { DeclarationSchemeEntity } from '../../../infrastructure/database/entities/declaration-scheme.entity';
import { DeclarationPresetEntity } from '../../../infrastructure/database/entities/declaration-preset.entity';
import { PolicyProjectEntity } from '../../../infrastructure/database/entities/policy-project.entity';
import { RegionPolicyFileEntity } from '../../../infrastructure/database/entities/region-policy-file.entity';
import { RegionEntity } from '../../../infrastructure/database/entities/region.entity';
import { OperationLogEntity } from '../../../infrastructure/database/entities/operation-log.entity';
import { EnterpriseProfileService } from '../profile/profile.service';
import { ClientService } from '../../client/client.service';
import type { EnterpriseInput } from '../profile/dto';
import { EnterpriseWorkspaceContactDto, EnterpriseWorkspaceDeclarationReviewDto, EnterpriseWorkspaceEmployeeDto, EnterpriseWorkspaceFinancialRecordDto, EnterpriseWorkspaceTaxAuditDto, EnterpriseWorkspaceIntellectualPropertyDto, EnterpriseWorkspaceResearchProjectDto, EnterpriseWorkspaceProductServiceDto, EnterpriseWorkspaceTransformationDto, EnterpriseWorkspaceAccountDto, EnterpriseWorkspaceCertificateDto, EnterpriseWorkspaceContractDto, EnterpriseWorkspaceDocumentDto, EnterpriseWorkspaceInvoiceDto, EnterpriseWorkspaceDeclarationDraftDto, EnterpriseWorkspaceBasicProfileDto } from './dto';
import { EnterpriseWorkspacePhotoDto } from './photo.dto';
type RiskLevel = 'high' | 'medium' | 'low';
type EnterpriseWorkspaceRisk = {
    code: string;
    description: string;
    level: RiskLevel;
    title: string;
};
type EvidenceChainDomain = 'intellectual_property' | 'research_project' | 'product_service' | 'transformation';
type EvidenceChainBreak = {
    code: string;
    description: string;
    nodeId: string;
    nodeName: string;
    nodeType: EvidenceChainDomain;
    routeName: string;
    severity: 'high' | 'medium';
    title: string;
};
type EvidenceChainNode = {
    code: string;
    id: string;
    links: Partial<Record<EvidenceChainDomain, string[]>>;
    name: string;
    type: EvidenceChainDomain;
};
type EnterpriseWorkspaceTodo = {
    description: string;
    key: string;
    level: RiskLevel;
    routeName: string;
    title: string;
};
type EnterpriseMaterialLedgerItem = {
    enterpriseId: string;
    enterpriseName: string;
    id: string;
    summary: string | null;
    title: string;
    type: EnterpriseMaterialLedgerType;
    updatedAt: Date;
};
type EnterpriseMaterialLedgerType = 'account' | 'certificate' | 'contract' | 'document' | 'employee' | 'finance' | 'intellectual_property' | 'invoice' | 'photo' | 'product_service' | 'research_project' | 'transformation';
type EmployeeImportFile = {
    filename: string;
    originalname: string;
    path?: string;
    size: number;
};
type MaterialTemplateUploadFile = {
    filename: string;
    originalname: string;
    path?: string;
    size: number;
};
type EnterpriseWorkspaceAttachmentType = 'certificate' | 'contract' | 'document' | 'employee' | 'intellectual_property' | 'invoice' | 'photo' | 'tax-audit';
export declare class EnterpriseWorkspaceService {
    private readonly declarationRepo;
    private readonly profileStatRepo;
    private readonly profileStatItemRepo;
    private readonly contactRepo;
    private readonly basicInfoRepo;
    private readonly personRepo;
    private readonly financeRecordRepo;
    private readonly employeeRecordRepo;
    private readonly propertyRecordRepo;
    private readonly accountRecordRepo;
    private readonly certificateRecordRepo;
    private readonly contractRecordRepo;
    private readonly documentRecordRepo;
    private readonly photoRecordRepo;
    private readonly materialParseErrorRepo;
    private readonly materialRepo;
    private readonly materialCheckRepo;
    private readonly declarationSchemeRepo;
    private readonly declarationPresetRepo;
    private readonly policyProjectRepo;
    private readonly regionPolicyFileRepo;
    private readonly regionRepo;
    private readonly operationLogRepo;
    private readonly clientService;
    private readonly enterpriseProfileService;
    constructor(declarationRepo: Repository<ClientDeclarationEntity>, profileStatRepo: Repository<EnterpriseProfileStatEntity>, profileStatItemRepo: Repository<EnterpriseProfileStatItemEntity>, contactRepo: Repository<EnterpriseContactEntity>, basicInfoRepo: Repository<EnterpriseBasicInfoEntity>, personRepo: Repository<EnterprisePersonEntity>, financeRecordRepo: Repository<EnterpriseFinanceRecordEntity>, employeeRecordRepo: Repository<EnterpriseEmployeeRecordEntity>, propertyRecordRepo: Repository<EnterprisePropertyRecordEntity>, accountRecordRepo: Repository<EnterpriseAccountRecordEntity>, certificateRecordRepo: Repository<EnterpriseCertificateRecordEntity>, contractRecordRepo: Repository<EnterpriseContractRecordEntity>, documentRecordRepo: Repository<EnterpriseDocumentRecordEntity>, photoRecordRepo: Repository<EnterprisePhotoRecordEntity>, materialParseErrorRepo: Repository<EnterpriseMaterialParseErrorEntity>, materialRepo: Repository<EnterpriseMaterialEntity>, materialCheckRepo: Repository<DeclarationMaterialCheckEntity>, declarationSchemeRepo: Repository<DeclarationSchemeEntity>, declarationPresetRepo: Repository<DeclarationPresetEntity>, policyProjectRepo: Repository<PolicyProjectEntity>, regionPolicyFileRepo: Repository<RegionPolicyFileEntity>, regionRepo: Repository<RegionEntity>, operationLogRepo: Repository<OperationLogEntity>, clientService: ClientService, enterpriseProfileService: EnterpriseProfileService);
    getSummary(enterpriseId: string, currentUser: CurrentUser): Promise<{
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
        risks: EnterpriseWorkspaceRisk[];
    }>;
    getEvidenceChain(enterpriseId: string, currentUser: CurrentUser): Promise<{
        breaks: EvidenceChainBreak[];
        nodes: EvidenceChainNode[];
        stats: {
            breakCount: number;
            connectedNodeCount: number;
            intellectualPropertyCount: number;
            productServiceCount: number;
            researchProjectCount: number;
            transformationCount: number;
        };
    }>;
    getOverview(currentUser: CurrentUser): Promise<{
        evidenceChainBreaks: number;
        expiringDeclarations: number;
        incompleteProfiles: number;
        materialPending: number;
        reviewingDeclarations: number;
        totalEnterprises: number;
    }>;
    getMaterialLedger(query: Record<string, string | string[] | undefined>, currentUser: CurrentUser): Promise<{
        items: EnterpriseMaterialLedgerItem[];
        page: number;
        pageSize: number;
        total: number;
    }>;
    listTodos(enterpriseId: string, currentUser: CurrentUser): Promise<EnterpriseWorkspaceTodo[]>;
    listCandidateProjects(enterpriseId: string, currentUser: CurrentUser): Promise<{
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
    createDeclarationDraft(enterpriseId: string, input: EnterpriseWorkspaceDeclarationDraftDto, currentUser: CurrentUser): Promise<{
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
    private resolveWorkspaceScheme;
    private resolveDeclarationConfiguration;
    listDeclarations(enterpriseId: string, currentUser: CurrentUser): Promise<{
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
    listDeclarationLedger(query: Record<string, string | string[] | undefined>, currentUser: CurrentUser): Promise<{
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
    getDeclarationDetail(enterpriseId: string, declarationId: string, currentUser: CurrentUser): Promise<{
        matchedScheme: {
            id: string;
            name: string;
            version: string;
        } | null;
        missingMaterialCount: number;
        configuration: {
            flow: {
                nodes: {
                    executionStatus: "unconfigured" | "pending" | "overdue" | "in_progress";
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
                    executionStatus: "unconfigured" | "pending" | "overdue" | "in_progress";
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
                    executionStatus: "unconfigured" | "pending" | "overdue" | "in_progress";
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
                    executionStatus: "unconfigured" | "pending" | "overdue" | "in_progress";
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
                executionStatus: "unconfigured" | "pending" | "overdue" | "in_progress";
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
    submitDeclarationForReview(enterpriseId: string, declarationId: string, currentUser: CurrentUser): Promise<{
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
    getProfile(enterpriseId: string, currentUser: CurrentUser): Promise<{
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
    getBasicProfile(enterpriseId: string, currentUser: CurrentUser): Promise<{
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
    updateBasicProfile(enterpriseId: string, input: EnterpriseWorkspaceBasicProfileDto, currentUser: CurrentUser): Promise<{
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
    reviewDeclaration(enterpriseId: string, declarationId: string, input: EnterpriseWorkspaceDeclarationReviewDto, currentUser: CurrentUser): Promise<{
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
    updateProfile(enterpriseId: string, input: EnterpriseInput, currentUser: CurrentUser): Promise<{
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
    listContacts(enterpriseId: string, currentUser: CurrentUser): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }[]>;
    createContact(enterpriseId: string, input: EnterpriseWorkspaceContactDto, currentUser: CurrentUser): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }>;
    updateContact(enterpriseId: string, contactId: string, input: EnterpriseWorkspaceContactDto, currentUser: CurrentUser): Promise<{
        email: string | null;
        id: string;
        isDefault: boolean;
        name: string;
        phone: string | null;
        position: string | null;
        remark: string | null;
        roleName: string | null;
    }>;
    removeContact(enterpriseId: string, contactId: string, currentUser: CurrentUser): Promise<null>;
    listFinancialRecords(enterpriseId: string, currentUser: CurrentUser, includeDeleted?: boolean): Promise<{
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
    listTaxAudits(enterpriseId: string, currentUser: CurrentUser, includeDeleted?: boolean): Promise<{
        fileClass: number | null;
        filePath: string | null;
        id: string;
        remark: string | null;
        status: number;
        taxCategory: string | null;
        year: string | null;
    }[]>;
    listEmployees(enterpriseId: string, user: CurrentUser, query?: Record<string, string | string[] | undefined>): Promise<{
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
    createEmployee(enterpriseId: string, input: EnterpriseWorkspaceEmployeeDto, user: CurrentUser): Promise<{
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
    updateEmployee(enterpriseId: string, employeeId: string, input: EnterpriseWorkspaceEmployeeDto, user: CurrentUser): Promise<{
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
    uploadEmployeeAttachment(enterpriseId: string, file: EmployeeImportFile | undefined, user: CurrentUser): Promise<{
        path: string;
    }>;
    removeEmployee(enterpriseId: string, employeeId: string, user: CurrentUser): Promise<null>;
    downloadEmployeeImportTemplate(enterpriseId: string, user: CurrentUser, response: Response): Promise<void>;
    exportEmployees(enterpriseId: string, user: CurrentUser, response: Response): Promise<void>;
    uploadFinanceAiParseFiles(enterpriseId: string, user: CurrentUser, files: EmployeeImportFile[]): Promise<{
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
    listFinanceAiParseDrafts(enterpriseId: string, user: CurrentUser): Promise<{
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
    approveFinanceAiParseDrafts(enterpriseId: string, user: CurrentUser, ids: string[]): Promise<{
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
    updateFinanceAiParseDraft(enterpriseId: string, draftId: string, input: {
        data?: Record<string, unknown>;
    }, user: CurrentUser): Promise<{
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
    rejectFinanceAiParseDrafts(enterpriseId: string, user: CurrentUser, ids: string[]): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryFinanceAiParseDrafts(enterpriseId: string, user: CurrentUser, ids: string[]): Promise<{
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
    removeFinanceAiParseDraft(enterpriseId: string, draftId: string, user: CurrentUser): Promise<{
        draftId: string;
        success: boolean;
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
    getEnterpriseMaterials(enterpriseId: string, user: CurrentUser): Promise<{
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
    previewEnterpriseMaterial(enterpriseId: string, materialId: string, user: CurrentUser, response: Response): Promise<void>;
    previewEnterpriseAttachment(enterpriseId: string, attachmentType: EnterpriseWorkspaceAttachmentType, recordId: string, filePath: string, user: CurrentUser, response: Response): Promise<void>;
    getEnterpriseMaterialErrors(enterpriseId: string, materialId: string, user: CurrentUser): Promise<{
        fieldName: string | null;
        id: string;
        message: string;
        rawValue: string | null;
        rowNumber: number | null;
        sheetName: string | null;
        suggestion: string | null;
    }[]>;
    uploadEnterpriseMaterial(enterpriseId: string, templateId: string, file: MaterialTemplateUploadFile, user: CurrentUser): Promise<{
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
    previewEmployeeImport(enterpriseId: string, file: EmployeeImportFile, user: CurrentUser): Promise<{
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
    confirmEmployeeImport(enterpriseId: string, input: {
        materialId?: string;
        skippedKeys?: string[];
    }, user: CurrentUser): Promise<{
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
    listIntellectualProperties(enterpriseId: string, user: CurrentUser): Promise<{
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
    uploadIpRecognitionPdfs(enterpriseId: string, user: CurrentUser, files: EmployeeImportFile[]): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listIpRecognitionDrafts(enterpriseId: string, user: CurrentUser): Promise<{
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
    listAiTasks(enterpriseId: string, user: CurrentUser): Promise<{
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
    removeAiTask(enterpriseId: string, taskId: string, user: CurrentUser): Promise<{
        taskId: string;
        success: boolean;
    }>;
    approveIpRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    updateIpRecognitionDraft(enterpriseId: string, draftId: string, input: {
        data?: Record<string, unknown>;
    }, user: CurrentUser): Promise<{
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
    rejectIpRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryIpRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    removeIpRecognitionDraft(enterpriseId: string, draftId: string, user: CurrentUser): Promise<{
        draftId: string;
        success: boolean;
    }>;
    createTransformationGenerationTask(enterpriseId: string, user: CurrentUser, input: {
        businessMode?: 'auto' | 'mixed' | 'product' | 'service';
        ipIds?: string[];
        targetCount?: number;
    }): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listTransformationGenerationDrafts(enterpriseId: string, user: CurrentUser): Promise<{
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
    approveTransformationGenerationDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    createResearchAutoMatchTask(enterpriseId: string, user: CurrentUser, input: {
        ipIds?: string[];
        targetCount?: number;
    }): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
        warning: string | null;
    }>;
    listResearchGenerationDrafts(enterpriseId: string, user: CurrentUser): Promise<{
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
    approveResearchGenerationDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    deleteResearchGenerationDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    createProductServiceGenerationTask(enterpriseId: string, user: CurrentUser, input: {
        businessMode?: 'auto' | 'mixed' | 'product' | 'service';
        includeExisting?: boolean;
        rdIds?: string[];
        targetCount?: number;
    }): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listProductServiceGenerationDrafts(enterpriseId: string, user: CurrentUser): Promise<{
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
    approveProductServiceGenerationDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    createIntellectualProperty(enterpriseId: string, input: EnterpriseWorkspaceIntellectualPropertyDto, user: CurrentUser): Promise<{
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
    updateIntellectualProperty(enterpriseId: string, propertyId: string, input: EnterpriseWorkspaceIntellectualPropertyDto, user: CurrentUser): Promise<{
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
    removeIntellectualProperty(enterpriseId: string, propertyId: string, user: CurrentUser): Promise<null>;
    clearPropertyResearchData(enterpriseId: string, user: CurrentUser): Promise<{
        draftCount: number;
        materialCount: number;
        recordCount: number;
        total: number;
    }>;
    previewIntellectualPropertySourceFile(enterpriseId: string, propertyId: string, user: CurrentUser, response: Response): Promise<void>;
    listResearchProjects(enterpriseId: string, user: CurrentUser): Promise<{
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
    createResearchProject(enterpriseId: string, input: EnterpriseWorkspaceResearchProjectDto, user: CurrentUser): Promise<{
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
    updateResearchProject(enterpriseId: string, propertyId: string, input: EnterpriseWorkspaceResearchProjectDto, user: CurrentUser): Promise<{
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
    removeResearchProject(enterpriseId: string, propertyId: string, user: CurrentUser): Promise<null>;
    listProductServices(enterpriseId: string, user: CurrentUser): Promise<{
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
    createProductService(enterpriseId: string, input: EnterpriseWorkspaceProductServiceDto, user: CurrentUser): Promise<{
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
    updateProductService(enterpriseId: string, propertyId: string, input: EnterpriseWorkspaceProductServiceDto, user: CurrentUser): Promise<{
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
    removeProductService(enterpriseId: string, propertyId: string, user: CurrentUser): Promise<null>;
    listTransformations(enterpriseId: string, user: CurrentUser): Promise<{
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
    createTransformation(enterpriseId: string, input: EnterpriseWorkspaceTransformationDto, user: CurrentUser): Promise<{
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
    updateTransformation(enterpriseId: string, propertyId: string, input: EnterpriseWorkspaceTransformationDto, user: CurrentUser): Promise<{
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
    removeTransformation(enterpriseId: string, propertyId: string, user: CurrentUser): Promise<null>;
    listArchiveRecords(enterpriseId: string, user: CurrentUser): Promise<{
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
    uploadContractRecognitionPdfs(enterpriseId: string, user: CurrentUser, files: EmployeeImportFile[]): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listContractRecognitionDrafts(enterpriseId: string, user: CurrentUser): Promise<{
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
    approveContractRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    updateContractRecognitionDraft(enterpriseId: string, draftId: string, input: {
        data?: Record<string, unknown>;
    }, user: CurrentUser): Promise<{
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
    rejectContractRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryContractRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    removeContractRecognitionDraft(enterpriseId: string, draftId: string, user: CurrentUser): Promise<{
        draftId: string;
        success: boolean;
    }>;
    uploadInvoiceRecognitionPdfs(enterpriseId: string, user: CurrentUser, files: EmployeeImportFile[]): Promise<{
        drafts: never[];
        taskId: string;
        total: number;
    }>;
    listInvoiceRecognitionDrafts(enterpriseId: string, user: CurrentUser): Promise<{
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
    approveInvoiceRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    updateInvoiceRecognitionDraft(enterpriseId: string, draftId: string, input: {
        data?: Record<string, unknown>;
    }, user: CurrentUser): Promise<{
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
    rejectInvoiceRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
        failed: {
            draftId: string;
            reason: string;
        }[];
        success: {
            draftId: string;
        }[];
        total: number;
    }>;
    retryInvoiceRecognitionDrafts(enterpriseId: string, user: CurrentUser, ids: Array<number | string>): Promise<{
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
    removeInvoiceRecognitionDraft(enterpriseId: string, draftId: string, user: CurrentUser): Promise<{
        draftId: string;
        success: boolean;
    }>;
    createContract(enterpriseId: string, input: EnterpriseWorkspaceContractDto, user: CurrentUser): Promise<{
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
    updateContract(enterpriseId: string, recordId: string, input: EnterpriseWorkspaceContractDto, user: CurrentUser): Promise<{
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
    removeContract(enterpriseId: string, recordId: string, user: CurrentUser): Promise<null>;
    createInvoice(enterpriseId: string, input: EnterpriseWorkspaceInvoiceDto, user: CurrentUser): Promise<{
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
    updateInvoice(enterpriseId: string, recordId: string, input: EnterpriseWorkspaceInvoiceDto, user: CurrentUser): Promise<{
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
    removeInvoice(enterpriseId: string, recordId: string, user: CurrentUser): Promise<null>;
    createDocument(enterpriseId: string, input: EnterpriseWorkspaceDocumentDto, user: CurrentUser): Promise<{
        fileClass: number | null;
        filePath: string | null;
        fileRemark: string | null;
        fileStartDate: string | null;
        fileStatus: number | null;
        fileTitle: string | null;
        fileVersion: string | null;
        id: string;
    }>;
    updateDocument(enterpriseId: string, recordId: string, input: EnterpriseWorkspaceDocumentDto, user: CurrentUser): Promise<{
        fileClass: number | null;
        filePath: string | null;
        fileRemark: string | null;
        fileStartDate: string | null;
        fileStatus: number | null;
        fileTitle: string | null;
        fileVersion: string | null;
        id: string;
    }>;
    removeDocument(enterpriseId: string, recordId: string, user: CurrentUser): Promise<null>;
    getGaoxinDocumentPackage(enterpriseId: string, user: CurrentUser): Promise<{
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
    adoptGaoxinDocumentPackage(enterpriseId: string, keys: string[] | undefined, user: CurrentUser): Promise<{
        savedItems: Record<string, unknown>[];
        skippedItems: {
            key: string;
            title: string;
        }[];
        summary: string;
    }>;
    createCertificate(enterpriseId: string, input: EnterpriseWorkspaceCertificateDto, user: CurrentUser): Promise<{
        id: string;
        qualificationCode: string | null;
        validUntil: string | null;
        zsClass: number | null;
        zsName: string | null;
        zsPath: string | null;
    }>;
    updateCertificate(enterpriseId: string, recordId: string, input: EnterpriseWorkspaceCertificateDto, user: CurrentUser): Promise<{
        id: string;
        qualificationCode: string | null;
        validUntil: string | null;
        zsClass: number | null;
        zsName: string | null;
        zsPath: string | null;
    }>;
    removeCertificate(enterpriseId: string, recordId: string, user: CurrentUser): Promise<null>;
    removeCertificates(enterpriseId: string, recordIds: string[], user: CurrentUser): Promise<{
        deletedCount: number;
    }>;
    createAccount(enterpriseId: string, input: EnterpriseWorkspaceAccountDto, user: CurrentUser): Promise<{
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
    updateAccount(enterpriseId: string, recordId: string, input: EnterpriseWorkspaceAccountDto, user: CurrentUser): Promise<{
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
    removeAccount(enterpriseId: string, recordId: string, user: CurrentUser): Promise<null>;
    listPhotos(enterpriseId: string, user: CurrentUser): Promise<{
        id: string;
        photoDes: string | null;
        photoFiles: string | null;
        photoStatus: number | null;
        photoTitle: string | null;
        psDate: string | null;
        updatedAt: Date;
    }[]>;
    createPhoto(enterpriseId: string, input: EnterpriseWorkspacePhotoDto, user: CurrentUser): Promise<{
        id: string;
        photoDes: string | null;
        photoFiles: string | null;
        photoStatus: number | null;
        photoTitle: string | null;
        psDate: string | null;
        updatedAt: Date;
    }>;
    updatePhoto(enterpriseId: string, photoId: string, input: EnterpriseWorkspacePhotoDto, user: CurrentUser): Promise<{
        id: string;
        photoDes: string | null;
        photoFiles: string | null;
        photoStatus: number | null;
        photoTitle: string | null;
        psDate: string | null;
        updatedAt: Date;
    }>;
    removePhoto(enterpriseId: string, photoId: string, user: CurrentUser): Promise<null>;
    createFinancialRecord(enterpriseId: string, input: EnterpriseWorkspaceFinancialRecordDto, user: CurrentUser): Promise<{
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
    updateFinancialRecord(enterpriseId: string, recordId: string, input: EnterpriseWorkspaceFinancialRecordDto, user: CurrentUser): Promise<{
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
    removeFinancialRecord(enterpriseId: string, recordId: string, user: CurrentUser): Promise<null>;
    restoreFinancialRecord(enterpriseId: string, recordId: string, user: CurrentUser): Promise<{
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
    createTaxAudit(enterpriseId: string, input: EnterpriseWorkspaceTaxAuditDto, user: CurrentUser): Promise<{
        fileClass: number | null;
        filePath: string | null;
        id: string;
        remark: string | null;
        status: number;
        taxCategory: string | null;
        year: string | null;
    }>;
    updateTaxAudit(enterpriseId: string, recordId: string, input: EnterpriseWorkspaceTaxAuditDto, user: CurrentUser): Promise<{
        fileClass: number | null;
        filePath: string | null;
        id: string;
        remark: string | null;
        status: number;
        taxCategory: string | null;
        year: string | null;
    }>;
    removeTaxAudit(enterpriseId: string, recordId: string, user: CurrentUser): Promise<null>;
    restoreTaxAudit(enterpriseId: string, recordId: string, user: CurrentUser): Promise<{
        fileClass: number | null;
        filePath: string | null;
        id: string;
        remark: string | null;
        status: number;
        taxCategory: string | null;
        year: string | null;
    }>;
    private buildRisks;
    private getEvidenceChainForAccessibleEnterprise;
    private buildEvidenceChain;
    private assertEnterpriseAccessible;
    private clearDefaultContacts;
    private requireContact;
    private requireEmployee;
    private requireName;
    private toContact;
    private requireWorkspaceDeclaration;
    private toDeclarationWorkspaceItem;
    private toDeclarationSummary;
    private parseSnapshot;
    private getFlowNodeExecutionStatus;
    private parseJsonArray;
    private getFlowNodes;
    private appendFlowHistory;
    private toNullableString;
    private getBasicProfileExtra;
    private parseJsonObject;
    private normalizeTextArray;
    private toNullableUnknownString;
    private toNullableNumber;
    private toNullableNumericString;
    private toNullableFlag;
    private formatBasicProfileDate;
    private parseBasicProfileDate;
    private requireBasicProfileText;
    private toBasicProfileShareholder;
    private replaceBasicProfileShareholders;
    private upsertWorkspaceDefaultContact;
    private getAttachmentPaths;
    private getAttachmentContentType;
    private parseJsonStringArray;
    private getQueryValue;
    private toTaxAudit;
    private toTaxAuditEntityData;
    private requireContractRecord;
    private requireDocumentRecord;
    private requireCertificateRecord;
    private requirePhotoRecord;
    private requireAccountRecord;
    private toContract;
    private toContractEntityData;
    private toInvoice;
    private toInvoiceEntityData;
    private toDocument;
    private toDocumentEntityData;
    private toCertificate;
    private toCertificateEntityData;
    private toPhoto;
    private toPhotoEntityData;
    private toAccount;
    private toAccountEntityData;
    private toFinancialRecord;
    private toFinancialRecordEntityData;
    private assertNoActiveFinanceRecordDuplicate;
    private toEmployee;
    private assertEmployeeAttachmentPaths;
    private assertArchiveAttachmentPaths;
    private assertTaxAuditAttachmentPath;
    private assertDocumentAttachmentPath;
    private assertCertificateAttachmentPath;
    private assertPhotoAttachmentPaths;
    private assertAttachmentPathForEnterprise;
    private isEmployeeAttachmentPathForEnterprise;
    private assertEmployeeIdCardUnique;
    private toEmployeeEntityData;
    private isValidDateOnly;
    private toIntellectualProperty;
    private sortWorkspacePropertyRowsByIpCode;
    private resolveWorkspaceIpCodeRank;
    private toIntellectualPropertyEntityData;
    private toResearchProject;
    private toResearchProjectEntityData;
    private parseRelationIds;
    private normalizeTransformationName;
    private normalizePropertyName;
    private assertPropertyNameUnique;
    private toProductService;
    private toProductServiceEntityData;
    private toTransformation;
    private toTransformationEntityData;
    private assertPropertyRelationsBelongToEnterprise;
    private assertRelationRecordsBelongToEnterprise;
}
export {};
