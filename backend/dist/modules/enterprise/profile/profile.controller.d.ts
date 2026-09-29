import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { EnterpriseInput } from './dto';
import { EnterpriseProfileService } from './profile.service';
export declare class EnterpriseProfileController {
    private readonly enterpriseProfileService;
    constructor(enterpriseProfileService: EnterpriseProfileService);
    list(user: CurrentUser, query: Record<string, string | string[] | undefined>): Promise<unknown>;
    detail(user: CurrentUser, id: string): Promise<unknown>;
    create(body: EnterpriseInput, user: CurrentUser): Promise<unknown>;
    update(user: CurrentUser, id: string, body: EnterpriseInput): Promise<unknown>;
    remove(user: CurrentUser, id: string): Promise<null>;
}
