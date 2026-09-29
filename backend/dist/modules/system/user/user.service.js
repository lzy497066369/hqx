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
exports.SystemUserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../../common/utils/date.util");
const password_util_1 = require("../../../common/utils/password.util");
const dept_entity_1 = require("../../../infrastructure/database/entities/dept.entity");
const enterprise_entity_1 = require("../../../infrastructure/database/entities/enterprise.entity");
const enterprise_owner_entity_1 = require("../../../infrastructure/database/entities/enterprise-owner.entity");
const enterprise_teacher_entity_1 = require("../../../infrastructure/database/entities/enterprise-teacher.entity");
const enterprise_user_entity_1 = require("../../../infrastructure/database/entities/enterprise-user.entity");
const role_entity_1 = require("../../../infrastructure/database/entities/role.entity");
const user_role_entity_1 = require("../../../infrastructure/database/entities/user-role.entity");
const user_entity_1 = require("../../../infrastructure/database/entities/user.entity");
const system_utils_1 = require("../shared/system.utils");
const DEFAULT_HOME_PATH = '/Dashboard/Workspace';
const DEFAULT_CLIENT_HOME_PATH = '/home';
let SystemUserService = class SystemUserService {
    constructor(userRepo, deptRepo, enterpriseRepo, enterpriseOwnerRepo, enterpriseTeacherRepo, enterpriseUserRepo, roleRepo, userRoleRepo) {
        this.userRepo = userRepo;
        this.deptRepo = deptRepo;
        this.enterpriseRepo = enterpriseRepo;
        this.enterpriseOwnerRepo = enterpriseOwnerRepo;
        this.enterpriseTeacherRepo = enterpriseTeacherRepo;
        this.enterpriseUserRepo = enterpriseUserRepo;
        this.roleRepo = roleRepo;
        this.userRoleRepo = userRoleRepo;
    }
    async list(query, portalType, currentUser) {
        const rows = await this.userRepo.find({
            relations: {
                userRoles: {
                    role: true,
                },
            },
            order: {
                id: 'ASC',
            },
            where: { portalType },
        });
        let items = rows.map((row) => this.toItem(row));
        if (portalType === 'client') {
            items = await this.attachEnterpriseInfo(items);
        }
        items = await this.applyProjectTeacherScope(items, portalType, currentUser);
        const name = this.getQueryValue(query.name)?.toLowerCase();
        const id = this.getQueryValue(query.id);
        const deptId = this.getQueryValue(query.deptId);
        const enterpriseId = this.getQueryValue(query.enterpriseId);
        const status = this.getQueryValue(query.status);
        const remark = this.getQueryValue(query.remark)?.toLowerCase();
        const startTime = this.getBoundaryTime(this.getQueryValue(query.startTime));
        const endTime = this.getBoundaryTime(this.getQueryValue(query.endTime), true);
        if (name) {
            items = items.filter((item) => item.name.toLowerCase().includes(name));
        }
        if (id) {
            items = items.filter((item) => item.id === id);
        }
        if (deptId) {
            items = items.filter((item) => item.deptId === deptId);
        }
        if (enterpriseId) {
            items = items.filter((item) => item.enterpriseId === enterpriseId);
        }
        if (status !== undefined) {
            items = items.filter((item) => String(item.status) === status);
        }
        if (remark) {
            items = items.filter((item) => (item.remark ?? '').toLowerCase().includes(remark));
        }
        if (startTime) {
            items = items.filter((item) => item.createTime >= startTime);
        }
        if (endTime) {
            items = items.filter((item) => item.createTime <= endTime);
        }
        const page = Math.max(Number(this.getQueryValue(query.page) ?? 1), 1);
        const pageSizeValue = this.getQueryValue(query.pageSize);
        const pageSize = Math.max(Number((pageSizeValue ?? items.length) || 10), 1);
        const start = (page - 1) * pageSize;
        return {
            items: items.slice(start, start + pageSize),
            total: items.length,
        };
    }
    isProjectTeacherScoped(user) {
        return Boolean(user &&
            user.portal === 'admin' &&
            user.roles.includes('project_teacher') &&
            !user.roles.includes('admin'));
    }
    async applyProjectTeacherScope(items, portalType, currentUser) {
        if (!this.isProjectTeacherScoped(currentUser)) {
            return items;
        }
        if (portalType === 'admin') {
            return items.filter((item) => item.id === String(currentUser.id));
        }
        const enterpriseIds = await this.getTeacherEnterpriseIds(currentUser.id);
        return items.filter((item) => (item.enterpriseIds ?? (item.enterpriseId ? [item.enterpriseId] : [])).some((enterpriseId) => enterpriseIds.has(enterpriseId)));
    }
    async getTeacherEnterpriseIds(userId) {
        const rows = await this.enterpriseTeacherRepo.find({
            where: {
                status: 1,
                teacherUserId: (0, system_utils_1.toStringId)(userId),
            },
        });
        return new Set(rows.map((item) => String(item.enterpriseId)));
    }
    async create(input, currentPortal) {
        const portalType = this.resolveInputPortal(input, currentPortal);
        const name = input.name?.trim();
        if (!name) {
            throw new common_1.BadRequestException('用户名称不能为空');
        }
        const dept = await this.resolveDept(input.deptId);
        const username = input.username?.trim() || name;
        await this.ensureUsernameAvailable(username);
        const entity = this.userRepo.create({
            deptId: dept?.id ?? null,
            deptName: dept?.name ?? null,
            homePath: (0, system_utils_1.toNullableString)(input.homePath) ??
                (portalType === 'client'
                    ? DEFAULT_CLIENT_HOME_PATH
                    : DEFAULT_HOME_PATH),
            password: await (0, password_util_1.hashPassword)(input.password?.trim() || '123456'),
            portalType,
            realName: name,
            remark: (0, system_utils_1.toNullableString)(input.remark),
            status: (0, system_utils_1.toNumber)(input.status, 1),
            username,
        });
        const saved = await this.userRepo.save(entity);
        let roles = [];
        if (input.roleIds !== undefined) {
            roles = await this.syncRoles(saved.id, input.roleIds, portalType);
        }
        await this.syncClientEnterpriseBinding(saved.id, roles, input, portalType);
        return this.toItem(await this.reloadUser(saved.id));
    }
    async update(id, input, currentPortal) {
        const portalType = this.resolveInputPortal(input, currentPortal);
        const entity = await this.userRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id), portalType },
        });
        if (!entity) {
            throw new common_1.NotFoundException('用户不存在');
        }
        if (input.name !== undefined) {
            const name = input.name.trim();
            if (!name) {
                throw new common_1.BadRequestException('用户名称不能为空');
            }
            entity.realName = name;
            if (!input.username?.trim()) {
                entity.username = entity.username || name;
            }
        }
        if (input.username !== undefined) {
            const username = input.username.trim();
            if (!username) {
                throw new common_1.BadRequestException('用户名不能为空');
            }
            entity.username = username;
        }
        if (input.password !== undefined && input.password.trim()) {
            entity.password = await (0, password_util_1.hashPassword)(input.password.trim());
        }
        if (input.homePath !== undefined) {
            entity.homePath = (0, system_utils_1.toNullableString)(input.homePath);
        }
        if (input.remark !== undefined) {
            entity.remark = (0, system_utils_1.toNullableString)(input.remark);
        }
        if (input.status !== undefined) {
            entity.status = (0, system_utils_1.toNumber)(input.status, entity.status);
        }
        if (input.deptId !== undefined) {
            const dept = await this.resolveDept(input.deptId);
            entity.deptId = dept?.id ?? null;
            entity.deptName = dept?.name ?? null;
        }
        await this.ensureUsernameAvailable(entity.username, entity.id);
        const saved = await this.userRepo.save(entity);
        let roles;
        if (input.roleIds !== undefined) {
            roles = await this.syncRoles(saved.id, input.roleIds, saved.portalType);
        }
        await this.syncClientEnterpriseBinding(saved.id, roles, input, saved.portalType);
        return this.toItem(await this.reloadUser(saved.id));
    }
    async remove(id, portalType) {
        const entity = await this.userRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id), portalType },
        });
        if (!entity) {
            throw new common_1.NotFoundException('用户不存在');
        }
        await this.userRoleRepo.delete({ userId: entity.id });
        if (entity.portalType === 'client') {
            await this.clearClientEnterpriseBindings(entity.id);
        }
        await this.userRepo.delete({ id: entity.id });
    }
    async resolveDept(deptId) {
        if (!deptId) {
            return null;
        }
        const dept = await this.deptRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(deptId) },
        });
        if (!dept) {
            throw new common_1.BadRequestException('关联部门不存在');
        }
        return dept;
    }
    async reloadUser(id) {
        const row = await this.userRepo.findOne({
            relations: {
                userRoles: {
                    role: true,
                },
            },
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!row) {
            throw new common_1.NotFoundException('用户不存在');
        }
        return row;
    }
    async attachEnterpriseInfo(items) {
        const userIds = items.map((item) => (0, system_utils_1.toStringId)(item.id));
        if (userIds.length === 0) {
            return items;
        }
        const [ownerBindings, teacherBindings, userBindings] = await Promise.all([
            this.enterpriseOwnerRepo.find({
                relations: { enterprise: true },
                where: { userId: (0, typeorm_2.In)(userIds) },
            }),
            this.enterpriseTeacherRepo.find({
                relations: { enterprise: true },
                where: { teacherUserId: (0, typeorm_2.In)(userIds) },
            }),
            this.enterpriseUserRepo.find({
                relations: { enterprise: true },
                where: { userId: (0, typeorm_2.In)(userIds) },
            }),
        ]);
        const enterpriseMap = new Map();
        const appendEnterprise = (userId, enterprise) => {
            if (!enterprise) {
                return;
            }
            const key = (0, system_utils_1.toStringId)(userId);
            const enterpriseId = (0, system_utils_1.toStringId)(enterprise.id);
            const existed = enterpriseMap.get(key);
            if (!existed) {
                enterpriseMap.set(key, {
                    enterpriseId,
                    enterpriseIds: [enterpriseId],
                    enterpriseName: enterprise.name,
                });
                return;
            }
            if (!existed.enterpriseIds.includes(enterpriseId)) {
                existed.enterpriseIds.push(enterpriseId);
                existed.enterpriseName = `${existed.enterpriseName}, ${enterprise.name}`;
            }
        };
        ownerBindings.forEach((item) => appendEnterprise(item.userId, item.enterprise));
        userBindings.forEach((item) => appendEnterprise(item.userId, item.enterprise));
        teacherBindings.forEach((item) => appendEnterprise(item.teacherUserId, item.enterprise));
        return items.map((item) => {
            const enterprise = enterpriseMap.get(item.id);
            return enterprise
                ? {
                    ...item,
                    enterpriseId: enterprise.enterpriseId,
                    enterpriseIds: enterprise.enterpriseIds,
                    enterpriseName: enterprise.enterpriseName,
                }
                : item;
        });
    }
    async syncRoles(userId, roleIds, portalType) {
        const ids = [
            ...new Set((0, system_utils_1.normalizeArray)(roleIds).map((item) => (0, system_utils_1.toStringId)(item))),
        ];
        await this.userRoleRepo.delete({ userId: (0, system_utils_1.toStringId)(userId) });
        if (ids.length === 0) {
            return [];
        }
        const roles = await this.roleRepo.find({
            where: {
                id: (0, typeorm_2.In)(ids),
                portalType,
            },
        });
        if (roles.length !== ids.length) {
            throw new common_1.BadRequestException('关联角色不存在或不属于当前端');
        }
        await this.userRoleRepo.save(roles.map((role) => this.userRoleRepo.create({
            roleId: role.id,
            userId: (0, system_utils_1.toStringId)(userId),
        })));
        return roles;
    }
    async syncClientEnterpriseBinding(userId, roles, input, portalType) {
        if (portalType !== 'client') {
            return;
        }
        const resolvedRoles = roles ?? (await this.getCurrentRoles(userId, portalType));
        const roleCodes = new Set(resolvedRoles.map((role) => role.code));
        const shouldBindOwner = roleCodes.has('enterprise_owner');
        const shouldBindTeacher = roleCodes.has('project_teacher');
        const shouldBindUser = roleCodes.has('enterprise_user');
        const shouldBindEnterprise = shouldBindOwner || shouldBindTeacher || shouldBindUser;
        if (!shouldBindEnterprise) {
            await this.clearClientEnterpriseBindings(userId);
            return;
        }
        const enterpriseId = (0, system_utils_1.toNullableString)(input.enterpriseId) ??
            (await this.getCurrentEnterpriseId(userId));
        if (!enterpriseId) {
            throw new common_1.BadRequestException('客户端用户必须关联企业');
        }
        await this.requireEnterprise(enterpriseId);
        await Promise.all([
            shouldBindOwner
                ? this.upsertOwnerBinding(userId, enterpriseId, input)
                : this.enterpriseOwnerRepo.delete({ userId: (0, system_utils_1.toStringId)(userId) }),
            shouldBindTeacher
                ? this.upsertTeacherBinding(userId, enterpriseId, input)
                : this.enterpriseTeacherRepo.delete({ teacherUserId: (0, system_utils_1.toStringId)(userId) }),
            shouldBindUser
                ? this.upsertEnterpriseUserBinding(userId, enterpriseId, input)
                : this.enterpriseUserRepo.delete({ userId: (0, system_utils_1.toStringId)(userId) }),
        ]);
    }
    async getCurrentRoles(userId, portalType) {
        const rows = await this.userRoleRepo.find({
            relations: { role: true },
            where: { userId: (0, system_utils_1.toStringId)(userId) },
        });
        return rows
            .map((item) => item.role)
            .filter((item) => Boolean(item) && item.portalType === portalType);
    }
    async getCurrentEnterpriseId(userId) {
        const [ownerBinding, userBinding, teacherBinding] = await Promise.all([
            this.enterpriseOwnerRepo.findOne({ where: { userId: (0, system_utils_1.toStringId)(userId) } }),
            this.enterpriseUserRepo.findOne({ where: { userId: (0, system_utils_1.toStringId)(userId) } }),
            this.enterpriseTeacherRepo.findOne({
                where: { teacherUserId: (0, system_utils_1.toStringId)(userId) },
            }),
        ]);
        return (ownerBinding?.enterpriseId ??
            userBinding?.enterpriseId ??
            teacherBinding?.enterpriseId ??
            null);
    }
    async clearClientEnterpriseBindings(userId) {
        await Promise.all([
            this.enterpriseOwnerRepo.delete({ userId: (0, system_utils_1.toStringId)(userId) }),
            this.enterpriseTeacherRepo.delete({ teacherUserId: (0, system_utils_1.toStringId)(userId) }),
            this.enterpriseUserRepo.delete({ userId: (0, system_utils_1.toStringId)(userId) }),
        ]);
    }
    async requireEnterprise(id) {
        const enterprise = await this.enterpriseRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!enterprise) {
            throw new common_1.BadRequestException('关联企业不存在');
        }
        return enterprise;
    }
    async ensureOwnerEnterpriseAvailable(enterpriseId, userId) {
        const existing = await this.enterpriseOwnerRepo.findOne({
            where: { enterpriseId: (0, system_utils_1.toStringId)(enterpriseId) },
        });
        if (existing && String(existing.userId) !== String(userId)) {
            throw new common_1.BadRequestException('该企业已绑定负责人');
        }
    }
    async ensureTeacherEnterpriseAvailable(enterpriseId, userId) {
        const existing = await this.enterpriseTeacherRepo.findOne({
            where: { enterpriseId: (0, system_utils_1.toStringId)(enterpriseId) },
        });
        if (existing && String(existing.teacherUserId) !== String(userId)) {
            throw new common_1.BadRequestException('该企业已绑定项目老师');
        }
    }
    async upsertOwnerBinding(userId, enterpriseId, input) {
        await this.ensureOwnerEnterpriseAvailable(enterpriseId, userId);
        const binding = await this.enterpriseOwnerRepo.findOne({
            where: { userId: (0, system_utils_1.toStringId)(userId) },
        });
        await this.enterpriseOwnerRepo.save(this.enterpriseOwnerRepo.create({
            ...binding,
            enterpriseId: (0, system_utils_1.toStringId)(enterpriseId),
            remark: (0, system_utils_1.toNullableString)(input.remark) ?? binding?.remark ?? null,
            status: (0, system_utils_1.toNumber)(input.status, binding?.status ?? 1),
            userId: (0, system_utils_1.toStringId)(userId),
        }));
    }
    async upsertTeacherBinding(userId, enterpriseId, input) {
        await this.ensureTeacherEnterpriseAvailable(enterpriseId, userId);
        const binding = await this.enterpriseTeacherRepo.findOne({
            where: { teacherUserId: (0, system_utils_1.toStringId)(userId) },
        });
        await this.enterpriseTeacherRepo.save(this.enterpriseTeacherRepo.create({
            ...binding,
            enterpriseId: (0, system_utils_1.toStringId)(enterpriseId),
            remark: (0, system_utils_1.toNullableString)(input.remark) ?? binding?.remark ?? null,
            status: (0, system_utils_1.toNumber)(input.status, binding?.status ?? 1),
            teacherUserId: (0, system_utils_1.toStringId)(userId),
        }));
    }
    async upsertEnterpriseUserBinding(userId, enterpriseId, input) {
        const binding = await this.enterpriseUserRepo.findOne({
            where: { userId: (0, system_utils_1.toStringId)(userId) },
        });
        await this.enterpriseUserRepo.save(this.enterpriseUserRepo.create({
            ...binding,
            enterpriseId: (0, system_utils_1.toStringId)(enterpriseId),
            isDefault: binding?.isDefault ?? 0,
            remark: (0, system_utils_1.toNullableString)(input.remark) ?? binding?.remark ?? null,
            status: (0, system_utils_1.toNumber)(input.status, binding?.status ?? 1),
            userId: (0, system_utils_1.toStringId)(userId),
        }));
    }
    async ensureUsernameAvailable(username, excludeId) {
        const existing = await this.userRepo.findOne({
            where: { username },
        });
        if (existing && String(existing.id) !== String(excludeId ?? '')) {
            throw new common_1.BadRequestException('用户名已存在');
        }
    }
    getQueryValue(value) {
        if (Array.isArray(value)) {
            return value[0];
        }
        return value;
    }
    getBoundaryTime(value, endOfDay = false) {
        if (!value) {
            return null;
        }
        return value.includes(' ')
            ? value
            : `${value} ${endOfDay ? '23:59:59' : '00:00:00'}`;
    }
    toItem(row) {
        const roles = row.userRoles
            ?.map((item) => item.role)
            .filter((item) => Boolean(item) && item.portalType === row.portalType) ?? [];
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            deptId: row.deptId,
            deptName: row.deptName,
            homePath: row.homePath,
            id: String(row.id),
            name: row.realName,
            portalType: row.portalType,
            roleIds: roles.map((item) => String(item.id)),
            roleNames: roles.map((item) => item.name),
            remark: row.remark,
            status: row.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
            username: row.username,
        };
    }
    resolveInputPortal(input, currentPortal) {
        const requestedPortal = (0, system_utils_1.normalizePortalType)(input.portalType, currentPortal);
        const portalType = (0, system_utils_1.resolveManagedPortalType)(input.portalType, currentPortal);
        if (currentPortal !== 'admin' && requestedPortal !== currentPortal) {
            throw new common_1.BadRequestException('只能维护当前端的用户');
        }
        return portalType;
    }
};
exports.SystemUserService = SystemUserService;
exports.SystemUserService = SystemUserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(dept_entity_1.DeptEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(enterprise_entity_1.EnterpriseEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(enterprise_owner_entity_1.EnterpriseOwnerEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(enterprise_teacher_entity_1.EnterpriseTeacherEntity)),
    __param(5, (0, typeorm_1.InjectRepository)(enterprise_user_entity_1.EnterpriseUserEntity)),
    __param(6, (0, typeorm_1.InjectRepository)(role_entity_1.RoleEntity)),
    __param(7, (0, typeorm_1.InjectRepository)(user_role_entity_1.UserRoleEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SystemUserService);
