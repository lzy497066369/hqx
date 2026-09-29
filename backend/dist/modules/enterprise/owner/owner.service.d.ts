import { Repository } from 'typeorm';
import { EnterpriseEntity } from '../../../infrastructure/database/entities/enterprise.entity';
import { EnterpriseOwnerEntity } from '../../../infrastructure/database/entities/enterprise-owner.entity';
import { EnterpriseAccountService } from '../shared/enterprise-account.service';
import { EnterpriseOwnerInput } from './dto';
type EnterpriseOwnerItem = {
    createTime: string;
    email: null | string;
    enterpriseId: string;
    enterpriseName: string;
    id: string;
    name: string;
    phone: null | string;
    remark: null | string;
    status: number;
    updateTime: string;
    userId: string;
    username: string;
};
export declare class EnterpriseOwnerService {
    private readonly ownerRepo;
    private readonly enterpriseRepo;
    private readonly accountService;
    constructor(ownerRepo: Repository<EnterpriseOwnerEntity>, enterpriseRepo: Repository<EnterpriseEntity>, accountService: EnterpriseAccountService);
    list(query: Record<string, string | string[] | undefined>): Promise<{
        items: EnterpriseOwnerItem[];
        total: number;
    }>;
    detail(id: string): Promise<EnterpriseOwnerItem>;
    create(input: EnterpriseOwnerInput): Promise<EnterpriseOwnerItem>;
    update(id: string, input: EnterpriseOwnerInput): Promise<EnterpriseOwnerItem>;
    resetPassword(id: string): Promise<void>;
    remove(id: string): Promise<void>;
    private requireEnterprise;
    private requireOwner;
    private ensureEnterpriseAvailable;
    private getQueryValue;
    private normalizeStatus;
    private toItem;
}
export {};
