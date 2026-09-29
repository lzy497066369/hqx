import type { CurrentUser } from '../interfaces/current-user.interface';
export interface IamCompanyScope {
    dataScope: 'all' | 'assigned';
    iamCompanyId: string;
    isDefault: boolean;
    relationType: string;
    sourceCompanyId: string;
    sourceSystem: string;
}
export declare class IamCompanyScopeService {
    private readonly cache;
    isEnabled(): boolean;
    getCompanyScopes(user: CurrentUser): Promise<IamCompanyScope[]>;
    getScopedEnterpriseIds(user: CurrentUser): Promise<null | Set<string>>;
    setDefaultCompany(user: CurrentUser, sourceCompanyId: string): Promise<void>;
    getPrimedCompanyScopes(userId: number): IamCompanyScope[];
    private fetchWithTimeout;
}
