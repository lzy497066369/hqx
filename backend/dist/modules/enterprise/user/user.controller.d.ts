import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { EnterpriseUserInput } from './dto';
import { EnterpriseUserService } from './user.service';
export declare class EnterpriseUserController {
    private readonly enterpriseUserService;
    constructor(enterpriseUserService: EnterpriseUserService);
    list(user: CurrentUser, query: Record<string, string | string[] | undefined>): Promise<unknown>;
    detail(user: CurrentUser, id: string): Promise<unknown>;
    create(user: CurrentUser, body: EnterpriseUserInput): Promise<unknown>;
    update(user: CurrentUser, id: string, body: EnterpriseUserInput): Promise<unknown>;
    resetPassword(user: CurrentUser, id: string): Promise<null>;
    remove(user: CurrentUser, id: string): Promise<null>;
}
