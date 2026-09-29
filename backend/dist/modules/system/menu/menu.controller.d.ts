import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { MenuInput } from './dto';
import { SystemMenuService } from './menu.service';
export declare class SystemMenuController {
    private readonly menuService;
    constructor(menuService: SystemMenuService);
    list(user: CurrentUser, portalType?: string): Promise<unknown>;
    nameExists(user: CurrentUser, name: string, portalType?: string, id?: string): Promise<boolean>;
    pathExists(user: CurrentUser, path: string, portalType?: string, id?: string): Promise<boolean>;
    create(user: CurrentUser, body: MenuInput): Promise<unknown>;
    update(user: CurrentUser, id: string, body: MenuInput): Promise<unknown>;
    remove(user: CurrentUser, id: string, portalType?: string): Promise<null>;
}
