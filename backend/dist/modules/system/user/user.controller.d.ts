import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { UserInput } from './dto';
import { SystemUserService } from './user.service';
export declare class SystemUserController {
    private readonly userService;
    constructor(userService: SystemUserService);
    list(user: CurrentUser, query: Record<string, string | string[] | undefined>): Promise<unknown>;
    create(user: CurrentUser, body: UserInput): Promise<unknown>;
    update(user: CurrentUser, id: string, body: UserInput): Promise<unknown>;
    remove(user: CurrentUser, id: string, portalType?: string): Promise<null>;
}
