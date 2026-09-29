import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { MenuRepository } from '../../infrastructure/database/repositories/menu.repository';
import { AuthService } from '../auth/auth.service';
import { MenuNode } from './menu-node.interface';
export declare class MenuService {
    private readonly authService;
    private readonly menuRepository;
    constructor(authService: AuthService, menuRepository: MenuRepository);
    getMenus(user: CurrentUser): Promise<MenuNode[]>;
    private buildTree;
    private filterTreeByPermissions;
    private isHiddenDetailRoute;
}
