import { Repository } from 'typeorm';
import type { PortalType } from '../../../common/types/portal-type';
import { MenuEntity } from '../entities/menu.entity';
export declare class MenuRepository {
    private readonly menuRepo;
    constructor(menuRepo: Repository<MenuEntity>);
    findAll(portalType?: PortalType, appCode?: string): Promise<MenuEntity[]>;
}
