import { Repository } from 'typeorm';
import type { CurrentUser } from '../../common/interfaces/current-user.interface';
import { ClientDeclarationEntity } from '../../infrastructure/database/entities/client-declaration.entity';
import { ClientUserProfileEntity } from '../../infrastructure/database/entities/client-user-profile.entity';
import { EnterpriseEmployeeRecordEntity } from '../../infrastructure/database/entities/enterprise-employee-record.entity';
import { EnterpriseEntity } from '../../infrastructure/database/entities/enterprise.entity';
import { EnterpriseFinanceRecordEntity } from '../../infrastructure/database/entities/enterprise-finance-record.entity';
import { EnterpriseMaterialEntity } from '../../infrastructure/database/entities/enterprise-material.entity';
import { EnterpriseOwnerEntity } from '../../infrastructure/database/entities/enterprise-owner.entity';
import { EnterpriseProfileStatEntity } from '../../infrastructure/database/entities/enterprise-profile-stat.entity';
import { EnterpriseProfileStatItemEntity } from '../../infrastructure/database/entities/enterprise-profile-stat-item.entity';
import { EnterprisePropertyRecordEntity } from '../../infrastructure/database/entities/enterprise-property-record.entity';
import { EnterpriseTeacherEntity } from '../../infrastructure/database/entities/enterprise-teacher.entity';
import { EnterpriseUserEntity } from '../../infrastructure/database/entities/enterprise-user.entity';
import { OperationLogEntity } from '../../infrastructure/database/entities/operation-log.entity';
import { PolicyProjectEntity } from '../../infrastructure/database/entities/policy-project.entity';
import { RegionPolicyFileEntity } from '../../infrastructure/database/entities/region-policy-file.entity';
import { UserEntity } from '../../infrastructure/database/entities/user.entity';
import { PolicyCollectService } from '../policy/collect/collect.service';
type EnterpriseScope = {
    ids?: string[];
    scoped: boolean;
};
type CountItem = {
    label: string;
    value: number;
};
type DashboardNotificationItem = {
    actionPath: string;
    actionText: string;
    content: string;
    id: string;
    level: 'high' | 'low' | 'medium';
    status: 'read' | 'unread';
    time: string;
    title: string;
};
type DashboardSyncItem = {
    actionPath: string;
    actionText: string;
    currentStep: null | string;
    description: string;
    id: string;
    jobId: string;
    progress: number;
    runId: string;
    status: string;
    time: string;
    title: string;
};
export declare class DashboardService {
    private readonly declarationRepo;
    private readonly clientUserProfileRepo;
    private readonly employeeRepo;
    private readonly enterpriseRepo;
    private readonly financeRepo;
    private readonly materialRepo;
    private readonly ownerRepo;
    private readonly profileStatRepo;
    private readonly profileStatItemRepo;
    private readonly propertyRepo;
    private readonly teacherRepo;
    private readonly enterpriseUserRepo;
    private readonly operationLogRepo;
    private readonly policyProjectRepo;
    private readonly policyFileRepo;
    private readonly userRepo;
    private readonly policyCollectService;
    constructor(declarationRepo: Repository<ClientDeclarationEntity>, clientUserProfileRepo: Repository<ClientUserProfileEntity>, employeeRepo: Repository<EnterpriseEmployeeRecordEntity>, enterpriseRepo: Repository<EnterpriseEntity>, financeRepo: Repository<EnterpriseFinanceRecordEntity>, materialRepo: Repository<EnterpriseMaterialEntity>, ownerRepo: Repository<EnterpriseOwnerEntity>, profileStatRepo: Repository<EnterpriseProfileStatEntity>, profileStatItemRepo: Repository<EnterpriseProfileStatItemEntity>, propertyRepo: Repository<EnterprisePropertyRecordEntity>, teacherRepo: Repository<EnterpriseTeacherEntity>, enterpriseUserRepo: Repository<EnterpriseUserEntity>, operationLogRepo: Repository<OperationLogEntity>, policyProjectRepo: Repository<PolicyProjectEntity>, policyFileRepo: Repository<RegionPolicyFileEntity>, userRepo: Repository<UserEntity>, policyCollectService: PolicyCollectService);
    getAdminAnalytics(user: CurrentUser): Promise<{
        activityTrend: {
            failed: number;
            label: string;
            success: number;
            value: number;
        }[];
        declarationStatusStats: CountItem[];
        enterpriseTrend: CountItem[];
        overview: {
            hint: string;
            key: string;
            label: string;
            value: number;
        }[];
        policyStatusStats: CountItem[];
        profileStatusStats: CountItem[];
        scope: EnterpriseScope;
        tableRows: {
            completenessRate: number;
            declarationCount: number;
            id: string;
            industry: string | null;
            name: string;
            profileStatus: string;
            status: number;
            updateTime: string;
        }[];
    }>;
    getAdminWorkbench(user: CurrentUser): Promise<{
        notificationSummary: {
            description: string;
            items: DashboardNotificationItem[];
            unread: number;
        };
        overview: {
            hint: string;
            key: string;
            label: string;
            value: number;
        }[];
        quickEntries: {
            icon: string;
            label: string;
            path: string;
        }[];
        policyCollectSummary: {
            changedPolicyCount: number;
            lastRun: {
                changedCount: number;
                createTime: string;
                currentStep: string | null;
                errorMessage: string | null;
                finishedAt: string | null;
                aiTaskId: string | null;
                id: string;
                ignoredCount: number;
                jobId: string;
                jobName: string;
                newCount: number;
                progress: number;
                sameCount: number;
                searchedKeywords: unknown;
                startedAt: string | null;
                status: string;
                stepMessage: string | null;
                totalCount: number;
                uncertainCount: number;
                updateTime: string;
            } | null;
            latestNotifications: {
                content: string | null;
                createTime: string;
                id: string;
                jobId: string | null;
                readAt: string | null;
                runId: string | null;
                runItemId: string | null;
                status: string;
                targetUserId: string | null;
                title: string;
                type: string;
                updateTime: string;
            }[];
            newPolicyCount: number;
            pendingReviewCount: number;
            unreadNotificationCount: number;
            uncertainCount: number;
        };
        syncSummary: {
            description: string;
            failed: number;
            items: DashboardSyncItem[];
            running: number;
        };
        todoItems: {
            actionText: string;
            description: string;
            key: string;
            priority: string;
            routePath: string;
            source: string;
            title: string;
        }[];
        workProgress: {
            key: string;
            label: string;
            percent: number;
            value: string;
        }[];
    }>;
    getClientAnalytics(user: CurrentUser): Promise<{
        company: {
            creditCode: string;
            id: string;
            industry: string | null;
            name: string;
            profileStatus: string;
            shortName: string | null;
            status: number;
        };
        declarationStats: CountItem[];
        employeeStats: {
            activeTotal: number;
            educationStats: CountItem[];
            rdStaffTotal: number;
            titleStats: CountItem[];
            total: number;
        };
        financeGrowthTrend: {
            highTechIncome: number;
            netAssets: number;
            netProfit: number;
            rdExpense: number;
            revenue: number;
            year: string;
        }[];
        materialStats: CountItem[];
        overview: ({
            hint: string;
            key: string;
            label: string;
            value: string;
        } | {
            hint: string;
            key: string;
            label: string;
            value: number;
        })[];
        profileItems: {
            attachmentCount: number;
            isCompleted: boolean;
            itemName: string;
            missingFields: string[];
            moduleKey: string;
            moduleName: string;
            recordCount: number;
            requiredMinCount: number;
            score: number;
            summary: string | null;
            tabKey: string;
        }[];
        profileStat: {
            attachmentRecords: number;
            calculatedAt: string | null;
            completedModules: number;
            completenessRate: number;
            enterpriseId: string | null;
            healthScore: number;
            highTechReadiness: {
                gaps: {
                    actionText: string;
                    blocking: boolean;
                    description: string;
                    itemName: string;
                    moduleKey: string;
                    tabKey: string;
                }[];
                readinessRate: number;
                readyItems: number;
                status: string;
                summary: string;
                totalItems: number;
            };
            items: {
                attachmentCount: number;
                isCompleted: boolean;
                itemName: string;
                missingFields: string[];
                moduleKey: string;
                moduleName: string;
                recordCount: number;
                requiredMinCount: number;
                score: number;
                summary: string | null;
                tabKey: string;
            }[];
            missingModules: never[];
            totalModules: number;
            totalRecords: number;
        };
        propertyStats: CountItem[];
        recentDeclarations: {
            companyId: string;
            currentNodeName: string | null;
            deadline: string | null;
            declarationNo: string;
            id: string;
            missingMaterialCount: number;
            policyType: string | null;
            progress: number;
            projectId: string;
            projectName: string;
            rejectedReason: string | null;
            status: string;
            submitTime: string | null;
            updateTime: string;
        }[];
    }>;
    getClientWorkbench(user: CurrentUser): Promise<{
        company: {
            creditCode: string;
            id: string;
            industry: string | null;
            name: string;
            profileStatus: string;
            shortName: string | null;
            status: number;
        };
        notificationSummary: {
            description: string;
            items: DashboardNotificationItem[];
            unread: number;
        };
        overview: ({
            hint: string;
            key: string;
            label: string;
            value: string;
        } | {
            hint: string;
            key: string;
            label: string;
            value: number;
        })[];
        quickEntries: {
            icon: string;
            label: string;
            path: string;
        }[];
        syncSummary: {
            description: string;
            failed: number;
            items: DashboardSyncItem[];
            running: number;
        };
        todoPreview: {
            actionText: string;
            category: string;
            description: string;
            key: string;
            moduleKey: string;
            priority: string;
            priorityReason: string;
            routePath: string;
            source: string;
            tabKey: string;
            title: string;
        }[];
        workProgress: {
            key: string;
            label: string;
            percent: number;
            value: string;
        }[];
    }>;
    getClientTodos(user: CurrentUser): Promise<{
        company: {
            creditCode: string;
            id: string;
            industry: string | null;
            name: string;
            profileStatus: string;
            shortName: string | null;
            status: number;
        };
        items: {
            actionText: string;
            category: string;
            description: string;
            key: string;
            moduleKey: string;
            priority: string;
            priorityReason: string;
            routePath: string;
            source: string;
            tabKey: string;
            title: string;
        }[];
        summary: {
            all: number;
            declaration: number;
            high: number;
            material: number;
            profile: number;
        };
    }>;
    private buildAdminCollectSummary;
    private buildClientSyncSummary;
    private assertAdminPortal;
    private resolveAdminEnterpriseScope;
    private applyEnterpriseScope;
    private scopedWhere;
    private countEnterprises;
    private countEnterpriseUsers;
    private countSystemUsers;
    private countDeclarations;
    private countMaterialIssues;
    private groupEnterpriseStatus;
    private groupPolicyStatus;
    private groupDeclarationStatus;
    private groupEnterpriseTrend;
    private groupActivityTrend;
    private getAdminEnterpriseRows;
    private findProfileStats;
    private getAdminProfileTodos;
    private getAdminDeclarationTodos;
    private toAdminNotificationItem;
    private toAdminSyncItem;
    private toClientNotificationItem;
    private toClientSyncItem;
    private resolveClientEnterprise;
    private toCompany;
    private toProfileStat;
    private toProfileItem;
    private toDeclarationItem;
    private buildReadiness;
    private buildFinanceGrowthTrend;
    private buildEmployeeStats;
    private countStatus;
    private toCountItems;
    private fillMonthSeries;
    private moduleRoute;
    private profileStatusLabel;
    private average;
    private percent;
    private toNumber;
    private parseStringArray;
    private parseJson;
    private addDays;
    private addMonths;
    private formatDate;
    private normalizePriority;
}
export {};
