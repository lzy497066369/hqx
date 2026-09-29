import { Repository } from 'typeorm';
import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { EnterpriseEntity } from '../../../infrastructure/database/entities/enterprise.entity';
import { EnterpriseTeacherEntity } from '../../../infrastructure/database/entities/enterprise-teacher.entity';
import { EnterpriseUserEntity } from '../../../infrastructure/database/entities/enterprise-user.entity';
import { EnterpriseAccountService } from '../shared/enterprise-account.service';
import { EnterpriseUserInput } from './dto';
type EnterpriseUserItem = {
    createTime: string;
    email: null | string;
    enterpriseId: string;
    enterpriseName: string;
    id: string;
    isDefault: number;
    name: string;
    phone: null | string;
    remark: null | string;
    status: number;
    updateTime: string;
    userId: string;
    username: string;
};
export declare class EnterpriseUserService {
    private readonly enterpriseUserRepo;
    private readonly enterpriseRepo;
    private readonly enterpriseTeacherRepo;
    private readonly accountService;
    constructor(enterpriseUserRepo: Repository<EnterpriseUserEntity>, enterpriseRepo: Repository<EnterpriseEntity>, enterpriseTeacherRepo: Repository<EnterpriseTeacherEntity>, accountService: EnterpriseAccountService);
    list(query: Record<string, string | string[] | undefined>, currentUser?: CurrentUser): Promise<{
        items: EnterpriseUserItem[];
        total: number;
    }>;
    detail(id: string, currentUser?: CurrentUser): Promise<EnterpriseUserItem>;
    create(input: EnterpriseUserInput, currentUser?: CurrentUser): Promise<EnterpriseUserItem>;
    update(id: string, input: EnterpriseUserInput, currentUser?: CurrentUser): Promise<EnterpriseUserItem>;
    resetPassword(id: string, currentUser?: CurrentUser): Promise<void>;
    remove(id: string, currentUser?: CurrentUser): Promise<void>;
    private isProjectTeacherScoped;
    private getScopedEnterpriseIds;
    private assertEnterpriseVisible;
    private requireEnterprise;
    private requireEnterpriseUser;
    private getQueryValue;
    private normalizeStatus;
    private normalizeFlag;
    private clearDefaultUsers;
    private toItem;
}
export {};
