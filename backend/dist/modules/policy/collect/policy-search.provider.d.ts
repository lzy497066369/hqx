import type { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { AiService } from '../../ai/ai.service';
import type { AiPolicyCollectSearchSource } from '../../ai/ai.types';
interface PolicySearchInput {
    bizId: string;
    jobId: string;
    jobName: string;
    keywords: string[];
    officialDomainRules?: null | string;
    policyCategory: string;
    policyCategoryName: string;
    projectName: string;
    publishDateEnd: string;
    publishDateStart: string;
    regionScope: string;
    regionName: string;
    systemDate: string;
}
interface PolicySearchOutput {
    rawResultCount: number;
    results: AiPolicyCollectSearchSource[];
    searchTaskId: string;
    queries: string[];
    warnings: string[];
}
export declare class PolicySearchProvider {
    private readonly aiService;
    constructor(aiService: AiService);
    searchOfficialPolicies(input: PolicySearchInput, user?: CurrentUser): Promise<PolicySearchOutput>;
    private buildQueries;
    private resolveCategoryQueries;
    private resolveRegionOfficialQueries;
    private resolveConfiguredDomainQueries;
    private resolveYearRangeTerm;
    private isOfficialLikely;
    private shouldKeepByPublishDate;
    private parseDate;
    private isOfficialUrl;
}
export {};
