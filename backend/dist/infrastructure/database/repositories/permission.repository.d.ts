import { Repository } from 'typeorm';
import { PermissionEntity } from '../entities/permission.entity';
export declare class PermissionRepository {
    private readonly permissionRepo;
    constructor(permissionRepo: Repository<PermissionEntity>);
    findByCodes(codes: string[]): Promise<PermissionEntity[]>;
}
