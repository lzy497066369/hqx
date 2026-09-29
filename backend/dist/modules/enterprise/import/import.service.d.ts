import { DataSource, Repository } from 'typeorm';
import { EnterpriseBasicInfoEntity } from '../../../infrastructure/database/entities/enterprise-basic-info.entity';
import { EnterpriseEntity } from '../../../infrastructure/database/entities/enterprise.entity';
import { EnterprisePersonEntity } from '../../../infrastructure/database/entities/enterprise-person.entity';
import { EnterpriseAccountService } from '../shared/enterprise-account.service';
import { EnterpriseImportConfirmInput } from './dto';
import { TianyanchaClientService } from './tianyancha-client.service';
import { TianyanchaLogService } from './tianyancha-log.service';
type EnterpriseImportSearchItem = {
    address: null | string;
    creditCode: null | string;
    establishTime: null | string;
    externalId: string;
    legalPerson: null | string;
    name: string;
    raw: Record<string, unknown>;
    regStatus: null | string;
};
export interface EnterpriseImportActor {
    id?: number;
    roles?: string[];
    username: string;
}
export declare class EnterpriseImportService {
    private readonly dataSource;
    private readonly basicInfoRepo;
    private readonly enterpriseRepo;
    private readonly personRepo;
    private readonly accountService;
    private readonly tianyanchaClient;
    private readonly tianyanchaLogService;
    constructor(dataSource: DataSource, basicInfoRepo: Repository<EnterpriseBasicInfoEntity>, enterpriseRepo: Repository<EnterpriseEntity>, personRepo: Repository<EnterprisePersonEntity>, accountService: EnterpriseAccountService, tianyanchaClient: TianyanchaClientService, tianyanchaLogService: TianyanchaLogService);
    search(keyword: string, user: EnterpriseImportActor): Promise<{
        items: EnterpriseImportSearchItem[];
    }>;
    preview(externalId: string, user: EnterpriseImportActor): Promise<unknown>;
    confirm(input: EnterpriseImportConfirmInput, user: EnterpriseImportActor): Promise<unknown>;
    private loadPreview;
    private extractSearchItems;
    private extractDetailRoot;
    private mapEnterpriseDetail;
    private mapPersonDetails;
    private findExistingEnterprise;
    private findExistingEnterpriseTx;
    private fallbackCreditCode;
    private generateInternalCode;
    private generateUsername;
    private parseJsonArray;
    private buildPersonUniqueKey;
    private serializeJson;
    private toStringArray;
    private extractArray;
    private pickValue;
    private ensureObject;
    private pickString;
    private pickPrimaryValue;
    private normalizeString;
    private parseDateValue;
    private parseTinyInt;
    private formatDateValue;
}
export {};
