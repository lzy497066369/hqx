import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { EnterpriseImportConfirmInput } from './dto';
import { EnterpriseImportService } from './import.service';
export declare class EnterpriseImportController {
    private readonly enterpriseImportService;
    constructor(enterpriseImportService: EnterpriseImportService);
    search(keyword: string, user: CurrentUser): Promise<unknown>;
    preview(externalId: string, user: CurrentUser): Promise<unknown>;
    confirm(body: EnterpriseImportConfirmInput, user: CurrentUser): Promise<unknown>;
}
