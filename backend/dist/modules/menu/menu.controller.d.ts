import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { MenuService } from './menu.service';
export declare class MenuController {
    private readonly menuService;
    constructor(menuService: MenuService);
    all(request: {
        currentUser: CurrentUser;
    }): Promise<import("./menu-node.interface").MenuNode[]>;
}
