import { Repository } from 'typeorm';
import { RoleEntity } from '../entities/role.entity';
export declare class RoleRepository {
    private readonly roleRepo;
    constructor(roleRepo: Repository<RoleEntity>);
    findByCodes(codes: string[]): Promise<RoleEntity[]>;
}
