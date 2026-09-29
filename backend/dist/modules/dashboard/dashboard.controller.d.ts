import type { CurrentUser } from '../../common/interfaces/current-user.interface';
import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getAdminAnalytics(currentUser: CurrentUser): Promise<{
        activityTrend: {
            failed: number;
            label: string;
            success: number;
            value: number;
        }[];
        declarationStatusStats: {
            label: string;
            value: number;
        }[];
        enterpriseTrend: {
            label: string;
            value: number;
        }[];
        overview: {
            hint: string;
            key: string;
            label: string;
            value: number;
        }[];
        policyStatusStats: {
            label: string;
            value: number;
        }[];
        profileStatusStats: {
            label: string;
            value: number;
        }[];
        scope: {
            ids?: string[];
            scoped: boolean;
        };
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
    getAdminWorkbench(currentUser: CurrentUser): Promise<{
        notificationSummary: {
            description: string;
            items: {
                actionPath: string;
                actionText: string;
                content: string;
                id: string;
                level: "high" | "low" | "medium";
                status: "read" | "unread";
                time: string;
                title: string;
            }[];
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
            items: {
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
            }[];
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
    getClientAnalytics(currentUser: CurrentUser): Promise<{
        company: {
            creditCode: string;
            id: string;
            industry: string | null;
            name: string;
            profileStatus: string;
            shortName: string | null;
            status: number;
        };
        declarationStats: {
            label: string;
            value: number;
        }[];
        employeeStats: {
            activeTotal: number;
            educationStats: {
                label: string;
                value: number;
            }[];
            rdStaffTotal: number;
            titleStats: {
                label: string;
                value: number;
            }[];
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
        materialStats: {
            label: string;
            value: number;
        }[];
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
        propertyStats: {
            label: string;
            value: number;
        }[];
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
    getClientWorkbench(currentUser: CurrentUser): Promise<{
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
            items: {
                actionPath: string;
                actionText: string;
                content: string;
                id: string;
                level: "high" | "low" | "medium";
                status: "read" | "unread";
                time: string;
                title: string;
            }[];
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
            items: {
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
            }[];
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
    getClientTodos(currentUser: CurrentUser): Promise<{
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
}
