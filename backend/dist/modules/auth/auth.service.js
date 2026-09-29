"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const password_util_1 = require("../../common/utils/password.util");
const enterprise_teacher_entity_1 = require("../../infrastructure/database/entities/enterprise-teacher.entity");
const app_entity_1 = require("../../infrastructure/database/entities/app.entity");
const menu_entity_1 = require("../../infrastructure/database/entities/menu.entity");
const permission_entity_1 = require("../../infrastructure/database/entities/permission.entity");
const user_app_entity_1 = require("../../infrastructure/database/entities/user-app.entity");
const user_repository_1 = require("../../infrastructure/database/repositories/user.repository");
const auth_runtime_config_1 = require("./auth-runtime.config");
const auth_types_1 = require("./auth.types");
const session_store_port_1 = require("./session-store.port");
const CLIENT_HOME_PATH = '/home';
const PROJECT_TEACHER_ROLE_CODE = 'project_teacher';
let AuthService = class AuthService {
    constructor(userRepository, sessionStore, menuRepo, permissionRepo, teacherRepo, appRepo, userAppRepo) {
        this.userRepository = userRepository;
        this.sessionStore = sessionStore;
        this.menuRepo = menuRepo;
        this.permissionRepo = permissionRepo;
        this.teacherRepo = teacherRepo;
        this.appRepo = appRepo;
        this.userAppRepo = userAppRepo;
    }
    async login(dto) {
        const account = dto.username.trim();
        const password = dto.password.trim();
        const appCode = this.resolveAppCode(dto.appCode);
        const app = await this.appRepo.findOne({
            where: { code: appCode, status: 1 },
        });
        if (!app) {
            throw new common_1.UnauthorizedException('当前账号无该系统访问权限');
        }
        const portal = dto.portal ?? app.defaultPortal ?? auth_types_1.DEFAULT_AUTH_PORTAL;
        const user = await this.userRepository.findByLoginAccountWithRelations(account);
        if (!user || !(await (0, password_util_1.verifyPassword)(password, user.password))) {
            throw new common_1.UnauthorizedException('用户名、手机号、邮箱或密码错误');
        }
        if (user.status !== 1) {
            throw new common_1.UnauthorizedException('当前账号无该端访问权限');
        }
        const userApp = await this.userAppRepo.findOne({
            where: {
                appCode,
                portalType: portal,
                status: 1,
                userId: user.id,
            },
        });
        const isKjqbProjectTeacher = appCode === auth_runtime_config_1.DEFAULT_AUTH_APP_CODE &&
            portal === 'client' &&
            this.isAdminProjectTeacher(user, appCode);
        if (!userApp && !isKjqbProjectTeacher) {
            throw new common_1.UnauthorizedException('当前账号无该系统访问权限');
        }
        const access = await this.resolvePortalAccess(user, portal, appCode, userApp?.homePath ?? undefined);
        if (access.roles.length === 0) {
            throw new common_1.UnauthorizedException('当前账号无该端访问权限');
        }
        await this.ensureClientProjectTeacherHasBinding(user, portal, access);
        if (!(0, password_util_1.isPasswordHash)(user.password)) {
            user.password = await (0, password_util_1.hashPassword)(password);
            await this.userRepository.save(user);
        }
        return this.sessionStore.createSession({
            appCode,
            email: user.email,
            homePath: access.homePath,
            id: Number(user.id),
            permissions: access.permissions,
            phone: user.phone,
            portal,
            realName: user.realName,
            roleNames: access.roleNames,
            roles: access.roles,
            username: user.username,
        });
    }
    async refresh(refreshToken) {
        if (!refreshToken) {
            throw new common_1.BadRequestException('缺少刷新令牌');
        }
        const session = await this.sessionStore.rotateSession(refreshToken);
        if (!session) {
            throw new common_1.UnauthorizedException('刷新令牌无效或已过期');
        }
        return session;
    }
    async logout(accessToken, refreshToken) {
        if (accessToken) {
            await this.sessionStore.revokeByAccessToken(accessToken);
        }
        if (refreshToken) {
            await this.sessionStore.revokeByRefreshToken(refreshToken);
        }
    }
    async getCurrentUser(accessToken) {
        const session = await this.sessionStore.findByAccessToken(accessToken);
        if (!session) {
            throw new common_1.UnauthorizedException('访问令牌无效或已过期');
        }
        return session.user;
    }
    getAccessCodes(user) {
        return user.permissions ?? [];
    }
    async getAccessCodesByUserId(userId, portal, appCode) {
        const user = await this.userRepository.findById(String(userId));
        if (!user) {
            throw new common_1.UnauthorizedException('用户不存在或已失效');
        }
        const resolvedAppCode = this.resolveAppCode(appCode);
        const resolvedPortal = portal ?? user.portalType;
        const userApp = await this.userAppRepo.findOne({
            where: {
                appCode: resolvedAppCode,
                portalType: resolvedPortal,
                status: 1,
                userId: user.id,
            },
        });
        if (!userApp &&
            !(resolvedAppCode === auth_runtime_config_1.DEFAULT_AUTH_APP_CODE &&
                resolvedPortal === 'client' &&
                this.isAdminProjectTeacher(user, resolvedAppCode))) {
            return [];
        }
        return (await this.resolvePortalAccess(user, resolvedPortal, resolvedAppCode, userApp?.homePath ?? undefined)).permissions;
    }
    async resolvePortalAccess(user, portal, appCode = (0, auth_runtime_config_1.resolveAuthRuntimeConfig)().appCode, homePath) {
        if (user.portalType === portal) {
            const roles = this.extractRoleEntities(user, portal, appCode);
            return {
                homePath: this.resolveHomePath(user, portal, homePath),
                permissions: this.extractPermissionsFromRoles(roles),
                roleNames: roles.map((item) => item.name),
                roles: roles.map((item) => item.code),
            };
        }
        if (appCode === auth_runtime_config_1.DEFAULT_AUTH_APP_CODE &&
            portal === 'client' &&
            this.isAdminProjectTeacher(user, appCode)) {
            const teacherRole = this.extractRoleEntities(user, 'admin', appCode).find((item) => item.code === PROJECT_TEACHER_ROLE_CODE);
            return {
                homePath: CLIENT_HOME_PATH,
                permissions: await this.getFullClientPermissions(appCode),
                roleNames: teacherRole ? [teacherRole.name] : ['项目老师'],
                roles: [PROJECT_TEACHER_ROLE_CODE],
            };
        }
        return {
            homePath: undefined,
            permissions: [],
            roleNames: [],
            roles: [],
        };
    }
    extractRoleEntities(user, portal, appCode) {
        return [
            ...new Map(user.userRoles
                ?.map((item) => item.role)
                .filter((item) => Boolean(item) &&
                item.status === 1 &&
                item.portalType === portal &&
                item.appCode === appCode)
                .map((item) => [item.code, item]) ?? []).values(),
        ];
    }
    extractPermissionsFromRoles(roles) {
        const permissions = roles.reduce((codes, role) => {
            const rolePermissions = role.rolePermissions ?? [];
            rolePermissions.forEach((rolePermission) => {
                if (rolePermission.permission &&
                    rolePermission.permission.status === 1) {
                    codes.push(rolePermission.permission.code);
                }
            });
            return codes;
        }, []);
        return [...new Set(permissions)];
    }
    async getFullClientPermissions(appCode) {
        const [permissions, menus] = await Promise.all([
            this.permissionRepo.find({
                where: {
                    appCode,
                    portalType: 'client',
                    status: 1,
                },
            }),
            this.menuRepo.find({
                where: {
                    appCode,
                    portalType: 'client',
                    status: 1,
                },
            }),
        ]);
        return [
            ...new Set([
                ...permissions.map((item) => item.code),
                ...menus.map((item) => item.authCode).filter((item) => Boolean(item)),
            ]),
        ];
    }
    isAdminProjectTeacher(user, appCode) {
        return (user.portalType === 'admin' &&
            this.extractRoleEntities(user, 'admin', appCode).some((item) => item.code === PROJECT_TEACHER_ROLE_CODE));
    }
    async ensureClientProjectTeacherHasBinding(user, portal, access) {
        if (portal !== 'client' ||
            !access.roles.includes(PROJECT_TEACHER_ROLE_CODE)) {
            return;
        }
        const bindingCount = await this.teacherRepo.count({
            where: {
                status: 1,
                teacherUserId: user.id,
            },
        });
        if (bindingCount === 0) {
            throw new common_1.UnauthorizedException('项目老师未绑定企业，无法登录客户端');
        }
    }
    resolveHomePath(user, portal, homePath) {
        if (portal === 'client') {
            const candidate = homePath ?? user.homePath;
            return candidate && !candidate.startsWith('/client/')
                ? candidate
                : CLIENT_HOME_PATH;
        }
        return homePath ?? user.homePath ?? undefined;
    }
    resolveAppCode(appCode) {
        return appCode?.trim().toLowerCase() || (0, auth_runtime_config_1.resolveAuthRuntimeConfig)().appCode;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(menu_entity_1.MenuEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(permission_entity_1.PermissionEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(enterprise_teacher_entity_1.EnterpriseTeacherEntity)),
    __param(5, (0, typeorm_1.InjectRepository)(app_entity_1.AppEntity)),
    __param(6, (0, typeorm_1.InjectRepository)(user_app_entity_1.UserAppEntity)),
    __metadata("design:paramtypes", [user_repository_1.UserRepository,
        session_store_port_1.SessionStore,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AuthService);
