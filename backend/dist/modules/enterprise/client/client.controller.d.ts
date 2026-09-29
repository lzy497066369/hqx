import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { EnterpriseClientService } from './client.service';
export declare class EnterpriseClientController {
    private readonly clientService;
    constructor(clientService: EnterpriseClientService);
    currentEnterprise(user: CurrentUser): Promise<unknown>;
}
