import { Repository } from 'typeorm';
import type { PortalType } from '../../../common/types/portal-type';
import { MenuEntity } from '../../../infrastructure/database/entities/menu.entity';
import { PermissionEntity } from '../../../infrastructure/database/entities/permission.entity';
import { RolePermissionEntity } from '../../../infrastructure/database/entities/role-permission.entity';
import { RoleEntity } from '../../../infrastructure/database/entities/role.entity';
import { UserRoleEntity } from '../../../infrastructure/database/entities/user-role.entity';
import { RoleInput } from './dto';
type RoleItem = {
    createTime: string;
    id: string;
    name: string;
    permissions?: string[];
    portalType: PortalType;
    remark: string | null;
    status: number;
    updateTime: string;
};
export declare class SystemRoleService {
    private readonly roleRepo;
    private readonly menuRepo;
    private readonly permissionRepo;
    private readonly rolePermissionRepo;
    private readonly userRoleRepo;
    constructor(roleRepo: Repository<RoleEntity>, menuRepo: Repository<MenuEntity>, permissionRepo: Repository<PermissionEntity>, rolePermissionRepo: Repository<RolePermissionEntity>, userRoleRepo: Repository<UserRoleEntity>);
    list(query: Record<string, string | string[] | undefined>, portalType: PortalType, appCode: string): Promise<{
        items: RoleItem[];
        total: number;
    }>;
    create(input: RoleInput, currentPortal: PortalType, appCode: string): Promise<RoleItem>;
    update(id: string, input: RoleInput, currentPortal: PortalType, appCode: string): Promise<RoleItem>;
    remove(id: string, portalType: PortalType, appCode: string): Promise<void>;
    private reloadRole;
    private syncPermissions;
    private toItem;
    private normalizeCode;
    private ensureRoleCodeAvailable;
    private resolveInputPortal;
    private getQueryValue;
    private getBoundaryTime;
}
export {};
