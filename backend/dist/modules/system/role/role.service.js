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
exports.SystemRoleService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const menu_entity_1 = require("../../../infrastructure/database/entities/menu.entity");
const permission_entity_1 = require("../../../infrastructure/database/entities/permission.entity");
const role_permission_entity_1 = require("../../../infrastructure/database/entities/role-permission.entity");
const role_entity_1 = require("../../../infrastructure/database/entities/role.entity");
const user_role_entity_1 = require("../../../infrastructure/database/entities/user-role.entity");
const date_util_1 = require("../../../common/utils/date.util");
const system_utils_1 = require("../shared/system.utils");
let SystemRoleService = class SystemRoleService {
    constructor(roleRepo, menuRepo, permissionRepo, rolePermissionRepo, userRoleRepo) {
        this.roleRepo = roleRepo;
        this.menuRepo = menuRepo;
        this.permissionRepo = permissionRepo;
        this.rolePermissionRepo = rolePermissionRepo;
        this.userRoleRepo = userRoleRepo;
    }
    async list(query, portalType, appCode) {
        const rows = await this.roleRepo.find({
            relations: {
                rolePermissions: {
                    permission: true,
                },
            },
            order: {
                id: 'ASC',
            },
            where: { appCode, portalType },
        });
        let items = await Promise.all(rows.map((row) => this.toItem(row)));
        const name = this.getQueryValue(query.name)?.toLowerCase();
        const id = this.getQueryValue(query.id);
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
    async create(input, currentPortal, appCode) {
        const portalType = this.resolveInputPortal(input, currentPortal);
        const name = input.name?.trim();
        if (!name) {
            throw new common_1.BadRequestException('角色名称不能为空');
        }
        const code = this.normalizeCode(name);
        await this.ensureRoleCodeAvailable(code, portalType, appCode);
        const entity = this.roleRepo.create({
            code,
            appCode,
            name,
            portalType,
            remark: (0, system_utils_1.toNullableString)(input.remark),
            status: (0, system_utils_1.toNumber)(input.status, 1),
        });
        const saved = await this.roleRepo.save(entity);
        await this.syncPermissions(saved.id, (0, system_utils_1.normalizeArray)(input.permissions), portalType, appCode);
        return this.toItem(await this.reloadRole(saved.id, appCode));
    }
    async update(id, input, currentPortal, appCode) {
        const portalType = this.resolveInputPortal(input, currentPortal);
        const entity = await this.roleRepo.findOne({
            where: { appCode, id: (0, system_utils_1.toStringId)(id), portalType },
        });
        if (!entity) {
            throw new common_1.NotFoundException('角色不存在');
        }
        if (input.name !== undefined) {
            const name = input.name.trim();
            if (!name) {
                throw new common_1.BadRequestException('角色名称不能为空');
            }
            entity.name = name;
        }
        if (input.remark !== undefined) {
            entity.remark = (0, system_utils_1.toNullableString)(input.remark);
        }
        if (input.status !== undefined) {
            entity.status = (0, system_utils_1.toNumber)(input.status, entity.status);
        }
        const saved = await this.roleRepo.save(entity);
        if (input.permissions !== undefined) {
            await this.syncPermissions(saved.id, (0, system_utils_1.normalizeArray)(input.permissions), saved.portalType, appCode);
        }
        return this.toItem(await this.reloadRole(saved.id, appCode));
    }
    async remove(id, portalType, appCode) {
        const entity = await this.roleRepo.findOne({
            where: { appCode, id: (0, system_utils_1.toStringId)(id), portalType },
        });
        if (!entity) {
            throw new common_1.NotFoundException('角色不存在');
        }
        await this.rolePermissionRepo.delete({ roleId: entity.id });
        await this.userRoleRepo.delete({ roleId: entity.id });
        await this.roleRepo.delete({ id: entity.id });
    }
    async reloadRole(id, appCode) {
        const row = await this.roleRepo.findOne({
            relations: {
                rolePermissions: {
                    permission: true,
                },
            },
            where: { appCode, id: (0, system_utils_1.toStringId)(id) },
        });
        if (!row) {
            throw new common_1.NotFoundException('角色不存在');
        }
        return row;
    }
    async syncPermissions(roleId, menuIds, portalType, appCode) {
        const uniqueMenuIds = [...new Set(menuIds.map((item) => (0, system_utils_1.toStringId)(item)))];
        const selectedMenus = menuIds.length
            ? await this.menuRepo.find({
                where: {
                    id: (0, typeorm_2.In)(uniqueMenuIds),
                    appCode,
                    portalType,
                },
            })
            : [];
        if (selectedMenus.length !== uniqueMenuIds.length) {
            throw new common_1.BadRequestException('关联菜单不存在');
        }
        const codes = [...new Set(selectedMenus.map((item) => item.authCode).filter(Boolean))];
        await this.rolePermissionRepo.delete({ roleId: (0, system_utils_1.toStringId)(roleId) });
        if (codes.length === 0) {
            return;
        }
        const existingPermissions = await this.permissionRepo.find({
            where: {
                code: (0, typeorm_2.In)(codes),
                appCode,
                portalType,
            },
        });
        const permissionMap = new Map(existingPermissions.map((item) => [item.code, item]));
        const savedPermissions = [];
        for (const menu of selectedMenus) {
            if (!menu.authCode) {
                continue;
            }
            const existed = permissionMap.get(menu.authCode);
            if (existed) {
                existed.name = menu.title;
                existed.status = menu.status;
                existed.type = menu.menuType;
                savedPermissions.push(existed);
                continue;
            }
            const permission = await this.permissionRepo.save(this.permissionRepo.create({
                code: menu.authCode,
                appCode,
                name: menu.title,
                portalType,
                type: menu.menuType,
                status: menu.status,
            }));
            permissionMap.set(permission.code, permission);
            savedPermissions.push(permission);
        }
        const changedPermissions = [...permissionMap.values()].filter((permission) => codes.includes(permission.code));
        if (changedPermissions.length > 0) {
            await this.permissionRepo.save(changedPermissions);
        }
        const uniquePermissions = new Map(savedPermissions.map((item) => [item.code, item]));
        await this.rolePermissionRepo.save([...uniquePermissions.values()].map((permission) => this.rolePermissionRepo.create({
            permissionId: permission.id,
            roleId: (0, system_utils_1.toStringId)(roleId),
        })));
    }
    async toItem(row) {
        const permissionCodes = row.rolePermissions
            ?.map((item) => item.permission?.code)
            .filter((item) => Boolean(item)) ?? [];
        const menus = permissionCodes.length
            ? await this.menuRepo.find({
                where: {
                    authCode: (0, typeorm_2.In)(permissionCodes),
                    appCode: row.appCode,
                    portalType: row.portalType,
                },
            })
            : [];
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            id: String(row.id),
            name: row.name,
            permissions: menus.map((item) => String(item.id)),
            portalType: row.portalType,
            remark: row.remark ?? null,
            status: row.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
    normalizeCode(name, fallback) {
        const code = name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_+|_+$/g, '');
        return code || fallback || `role_${Date.now()}`;
    }
    async ensureRoleCodeAvailable(code, portalType, appCode) {
        const existing = await this.roleRepo.findOne({
            where: { appCode, code, portalType },
        });
        if (existing) {
            throw new common_1.BadRequestException('角色编码已存在');
        }
    }
    resolveInputPortal(input, currentPortal) {
        const requestedPortal = (0, system_utils_1.normalizePortalType)(input.portalType, currentPortal);
        const portalType = (0, system_utils_1.resolveManagedPortalType)(input.portalType, currentPortal);
        if (currentPortal !== 'admin' && requestedPortal !== currentPortal) {
            throw new common_1.BadRequestException('只能维护当前端的角色');
        }
        return portalType;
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
};
exports.SystemRoleService = SystemRoleService;
exports.SystemRoleService = SystemRoleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(role_entity_1.RoleEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(menu_entity_1.MenuEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(permission_entity_1.PermissionEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(role_permission_entity_1.RolePermissionEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(user_role_entity_1.UserRoleEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SystemRoleService);
