import { Repository } from 'typeorm';
import { RoleEntity } from '../../../infrastructure/database/entities/role.entity';
import { UserRoleEntity } from '../../../infrastructure/database/entities/user-role.entity';
import { UserEntity } from '../../../infrastructure/database/entities/user.entity';
export interface EnterpriseAccountInput {
    allowDuplicateEmail?: boolean;
    allowDuplicatePhone?: boolean;
    email?: null | string;
    name?: string;
    password?: string;
    phone?: null | string;
    remark?: null | string;
    status?: number | string;
    username?: string;
}
type AccountRepoOverrides = {
    roleRepo?: Repository<RoleEntity>;
    userRepo?: Repository<UserEntity>;
    userRoleRepo?: Repository<UserRoleEntity>;
};
export declare class EnterpriseAccountService {
    private readonly userRepo;
    private readonly roleRepo;
    private readonly userRoleRepo;
    constructor(userRepo: Repository<UserEntity>, roleRepo: Repository<RoleEntity>, userRoleRepo: Repository<UserRoleEntity>);
    createAccount(input: EnterpriseAccountInput, roleCode: string, repoOverrides?: AccountRepoOverrides): Promise<UserEntity>;
    updateAccount(user: UserEntity, input: EnterpriseAccountInput, roleCode: string): Promise<UserEntity>;
    resetPassword(user: UserEntity, password?: string): Promise<void>;
    removeAccount(user: UserEntity): Promise<void>;
    private ensureRole;
    private ensureAccountAvailable;
    private normalizeRequiredText;
    private normalizeStatus;
}
export {};
