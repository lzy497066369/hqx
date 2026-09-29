import { Repository } from 'typeorm';
import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { SessionRecord } from '../../common/interfaces/session-record.interface';
import type { PortalType } from '../../common/types/portal-type';
import { EnterpriseTeacherEntity } from '../../infrastructure/database/entities/enterprise-teacher.entity';
import { AppEntity } from '../../infrastructure/database/entities/app.entity';
import { MenuEntity } from '../../infrastructure/database/entities/menu.entity';
import { PermissionEntity } from '../../infrastructure/database/entities/permission.entity';
import { UserEntity } from '../../infrastructure/database/entities/user.entity';
import { UserAppEntity } from '../../infrastructure/database/entities/user-app.entity';
import { UserRepository } from '../../infrastructure/database/repositories/user.repository';
import { LoginDto } from './dto/login.dto';
import { SessionStore } from './session-store.port';
export interface PortalAccess {
    homePath?: string;
    permissions: string[];
    roleNames: string[];
    roles: string[];
}
export declare class AuthService {
    private readonly userRepository;
    private readonly sessionStore;
    private readonly menuRepo;
    private readonly permissionRepo;
    private readonly teacherRepo;
    private readonly appRepo;
    private readonly userAppRepo;
    constructor(userRepository: UserRepository, sessionStore: SessionStore, menuRepo: Repository<MenuEntity>, permissionRepo: Repository<PermissionEntity>, teacherRepo: Repository<EnterpriseTeacherEntity>, appRepo: Repository<AppEntity>, userAppRepo: Repository<UserAppEntity>);
    login(dto: LoginDto): Promise<SessionRecord>;
    refresh(refreshToken: string | null): Promise<SessionRecord>;
    logout(accessToken: string | null, refreshToken: string | null): Promise<void>;
    getCurrentUser(accessToken: string): Promise<CurrentUser>;
    getAccessCodes(user: CurrentUser): string[];
    getAccessCodesByUserId(userId: number, portal?: PortalType, appCode?: string): Promise<string[]>;
    resolvePortalAccess(user: UserEntity, portal: PortalType, appCode?: string, homePath?: string): Promise<PortalAccess>;
    private extractRoleEntities;
    private extractPermissionsFromRoles;
    private getFullClientPermissions;
    private isAdminProjectTeacher;
    private ensureClientProjectTeacherHasBinding;
    private resolveHomePath;
    private resolveAppCode;
}
