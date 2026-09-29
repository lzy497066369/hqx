import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { RoleInput } from './dto';
import { SystemRoleService } from './role.service';
export declare class SystemRoleController {
    private readonly roleService;
    constructor(roleService: SystemRoleService);
    list(user: CurrentUser, query: Record<string, string | string[] | undefined>): Promise<unknown>;
    create(user: CurrentUser, body: RoleInput): Promise<unknown>;
    update(user: CurrentUser, id: string, body: RoleInput): Promise<unknown>;
    remove(user: CurrentUser, id: string, portalType?: string): Promise<null>;
}
