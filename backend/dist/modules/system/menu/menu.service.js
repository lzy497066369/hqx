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
exports.SystemMenuService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const menu_entity_1 = require("../../../infrastructure/database/entities/menu.entity");
const permission_entity_1 = require("../../../infrastructure/database/entities/permission.entity");
const role_permission_entity_1 = require("../../../infrastructure/database/entities/role-permission.entity");
const date_util_1 = require("../../../common/utils/date.util");
const system_utils_1 = require("../shared/system.utils");
let SystemMenuService = class SystemMenuService {
    constructor(menuRepo, permissionRepo, rolePermissionRepo) {
        this.menuRepo = menuRepo;
        this.permissionRepo = permissionRepo;
        this.rolePermissionRepo = rolePermissionRepo;
    }
    async list(portalType, appCode) {
        const rows = await this.menuRepo.find({
            order: {
                orderNum: 'ASC',
                id: 'ASC',
            },
            where: { appCode, portalType },
        });
        return (0, system_utils_1.buildTree)(rows.map((row) => this.toItem(row)), (left, right) => left.orderNum - right.orderNum || left.id.localeCompare(right.id));
    }
    async isNameExists(name, portalType, appCode, id) {
        if (!name.trim()) {
            return false;
        }
        const qb = this.menuRepo
            .createQueryBuilder('menu')
            .where('menu.name = :name', { name: name.trim() })
            .andWhere('menu.portalType = :portalType', { portalType });
        qb.andWhere('menu.appCode = :appCode', { appCode });
        if (id) {
            qb.andWhere('menu.id <> :id', { id: (0, system_utils_1.toStringId)(id) });
        }
        return (await qb.getCount()) > 0;
    }
    async isPathExists(path, portalType, appCode, id) {
        if (!path.trim()) {
            return false;
        }
        const qb = this.menuRepo
            .createQueryBuilder('menu')
            .where('menu.path = :path', { path: path.trim() })
            .andWhere('menu.portalType = :portalType', { portalType });
        qb.andWhere('menu.appCode = :appCode', { appCode });
        if (id) {
            qb.andWhere('menu.id <> :id', { id: (0, system_utils_1.toStringId)(id) });
        }
        return (await qb.getCount()) > 0;
    }
    async create(input, currentPortal, appCode) {
        const portalType = this.resolveInputPortal(input, currentPortal);
        await this.assertValidInput(input, portalType, appCode);
        const entity = this.menuRepo.create(await this.normalizeInput(input, portalType, appCode));
        const saved = await this.menuRepo.save(entity);
        await this.syncPermissionByMenu(saved);
        return this.toItem(saved);
    }
    async update(id, input, currentPortal, appCode) {
        const portalType = this.resolveInputPortal(input, currentPortal);
        const entity = await this.menuRepo.findOne({
            where: { appCode, id: (0, system_utils_1.toStringId)(id), portalType },
        });
        if (!entity) {
            throw new common_1.NotFoundException('菜单不存在');
        }
        const previousAuthCode = entity.authCode;
        await this.assertValidInput(input, portalType, appCode, entity);
        Object.assign(entity, await this.normalizeInput(input, portalType, appCode, entity));
        const saved = await this.menuRepo.save(entity);
        await this.syncPermissionByMenu(saved, previousAuthCode);
        return this.toItem(saved);
    }
    async remove(id, portalType, appCode) {
        const entity = await this.menuRepo.findOne({
            where: { appCode, id: (0, system_utils_1.toStringId)(id), portalType },
        });
        if (!entity) {
            throw new common_1.NotFoundException('菜单不存在');
        }
        const childCount = await this.menuRepo.count({
            where: { appCode, parentId: entity.id, portalType },
        });
        if (childCount > 0) {
            throw new common_1.BadRequestException('请先删除子菜单');
        }
        await this.menuRepo.delete({ id: entity.id });
        await this.removePermissionByAuthCode(entity.authCode, entity.portalType, entity.appCode);
    }
    async normalizeInput(input, portalType, appCode, current) {
        const menuType = input.type === undefined
            ? current?.menuType ?? 'menu'
            : String(input.type);
        const title = input.meta?.title?.trim() ?? current?.title;
        const name = input.name?.trim() ?? current?.name;
        const path = this.resolvePath(input, menuType, current);
        if (!title || !name || (menuType !== 'button' && !path)) {
            this.assertRequired(input, current);
        }
        const parentId = await this.resolveParentId(input.parentId, portalType, appCode, current);
        return {
            authCode: input.authCode === undefined
                ? current?.authCode ?? null
                : (0, system_utils_1.toNullableString)(input.authCode),
            component: input.component === undefined
                ? current?.component ?? null
                : (0, system_utils_1.toNullableString)(input.component),
            icon: input.meta?.icon === undefined
                ? current?.icon ?? null
                : (0, system_utils_1.toNullableString)(input.meta.icon),
            menuType,
            appCode,
            name,
            orderNum: input.orderNum === undefined
                ? current?.orderNum ?? 0
                : (0, system_utils_1.toNumber)(input.orderNum, current?.orderNum ?? 0),
            parentId,
            path,
            portalType,
            redirectPath: input.redirect === undefined
                ? current?.redirectPath ?? null
                : (0, system_utils_1.toNullableString)(input.redirect),
            status: input.status === undefined
                ? current?.status ?? 1
                : (0, system_utils_1.toNumber)(input.status, current?.status ?? 1),
            title,
        };
    }
    assertRequired(input, current) {
        const name = input.name?.trim() ?? current?.name;
        const title = input.meta?.title?.trim() ?? current?.title;
        const menuType = input.type === undefined
            ? current?.menuType ?? 'menu'
            : String(input.type);
        const path = this.resolvePath(input, menuType, current);
        if (!name || !title || (menuType !== 'button' && !path)) {
            throw new common_1.BadRequestException('菜单名称、标题不能为空，目录和菜单还需要配置路径');
        }
    }
    async assertValidInput(input, portalType, appCode, current) {
        const menuType = input.type === undefined
            ? current?.menuType ?? 'menu'
            : String(input.type);
        const name = input.name?.trim() ?? current?.name;
        const path = this.resolvePath(input, menuType, current);
        const authCode = input.authCode === undefined
            ? current?.authCode ?? null
            : (0, system_utils_1.toNullableString)(input.authCode);
        this.assertRequired(input, current);
        if (!['catalog', 'menu', 'button'].includes(menuType)) {
            throw new common_1.BadRequestException('菜单类型不合法');
        }
        await this.ensureNameAvailable(name, portalType, appCode, current?.id);
        if (path) {
            await this.ensurePathAvailable(path, portalType, appCode, current?.id);
        }
        if (authCode) {
            await this.ensureAuthCodeAvailable(authCode, portalType, appCode, current?.id);
        }
        await this.resolveParentId(input.parentId, portalType, appCode, current);
    }
    resolvePath(input, menuType, current) {
        const rawPath = input.path?.trim() ?? current?.path ?? '';
        if (rawPath) {
            return rawPath;
        }
        if (menuType !== 'button') {
            return rawPath;
        }
        const name = input.name?.trim() ?? current?.name ?? 'button';
        const parentId = input.parentId ?? current?.parentId ?? 'root';
        return `/__button__/${String(parentId)}/${name}`;
    }
    async resolveParentId(parentId, portalType, appCode, current) {
        if (parentId === undefined) {
            return current?.parentId ?? null;
        }
        const normalizedParentId = (0, system_utils_1.toNullableString)(parentId);
        if (!normalizedParentId) {
            return null;
        }
        if (current && normalizedParentId === String(current.id)) {
            throw new common_1.BadRequestException('上级菜单不能选择自己');
        }
        const parent = await this.menuRepo.findOne({
            where: { appCode, id: (0, system_utils_1.toStringId)(normalizedParentId), portalType },
        });
        if (!parent) {
            throw new common_1.BadRequestException('上级菜单不存在');
        }
        if (current) {
            await this.assertNotDescendantParent(String(current.id), normalizedParentId, portalType, appCode);
        }
        return normalizedParentId;
    }
    async assertNotDescendantParent(currentId, parentId, portalType, appCode) {
        const rows = await this.menuRepo.find({
            order: {
                id: 'ASC',
            },
            where: { appCode, portalType },
        });
        const parentMap = new Map(rows.map((row) => [String(row.id), row.parentId ? String(row.parentId) : null]));
        let cursor = parentId;
        while (cursor) {
            if (cursor === currentId) {
                throw new common_1.BadRequestException('上级菜单不能选择当前菜单或其子菜单');
            }
            cursor = parentMap.get(cursor) ?? null;
        }
    }
    async ensureNameAvailable(name, portalType, appCode, excludeId) {
        const qb = this.menuRepo
            .createQueryBuilder('menu')
            .where('menu.name = :name', { name })
            .andWhere('menu.portalType = :portalType', { portalType });
        qb.andWhere('menu.appCode = :appCode', { appCode });
        if (excludeId) {
            qb.andWhere('menu.id <> :id', { id: (0, system_utils_1.toStringId)(excludeId) });
        }
        if ((await qb.getCount()) > 0) {
            throw new common_1.BadRequestException('菜单名称已存在');
        }
    }
    async ensurePathAvailable(path, portalType, appCode, excludeId) {
        const qb = this.menuRepo
            .createQueryBuilder('menu')
            .where('menu.path = :path', { path })
            .andWhere('menu.portalType = :portalType', { portalType });
        qb.andWhere('menu.appCode = :appCode', { appCode });
        if (excludeId) {
            qb.andWhere('menu.id <> :id', { id: (0, system_utils_1.toStringId)(excludeId) });
        }
        if ((await qb.getCount()) > 0) {
            throw new common_1.BadRequestException('菜单路径已存在');
        }
    }
    async ensureAuthCodeAvailable(authCode, portalType, appCode, excludeId) {
        const qb = this.menuRepo
            .createQueryBuilder('menu')
            .where('menu.authCode = :authCode', { authCode })
            .andWhere('menu.portalType = :portalType', { portalType });
        qb.andWhere('menu.appCode = :appCode', { appCode });
        if (excludeId) {
            qb.andWhere('menu.id <> :id', { id: (0, system_utils_1.toStringId)(excludeId) });
        }
        if ((await qb.getCount()) > 0) {
            throw new common_1.BadRequestException('权限标识已存在');
        }
    }
    async syncPermissionByMenu(menu, previousAuthCode) {
        const oldAuthCode = previousAuthCode ?? menu.authCode;
        const newAuthCode = menu.authCode ? String(menu.authCode) : null;
        if (oldAuthCode && oldAuthCode !== newAuthCode) {
            await this.migratePermissionCode(oldAuthCode, newAuthCode, menu);
            if (!newAuthCode) {
                return;
            }
        }
        if (!newAuthCode) {
            return;
        }
        const permission = await this.permissionRepo.findOne({
            where: {
                appCode: menu.appCode,
                code: newAuthCode,
                portalType: menu.portalType,
            },
        });
        await this.permissionRepo.save(this.permissionRepo.create({
            ...(permission ? { id: permission.id } : {}),
            code: newAuthCode,
            appCode: menu.appCode,
            name: menu.title,
            portalType: menu.portalType,
            status: menu.status,
            type: menu.menuType,
        }));
    }
    async migratePermissionCode(oldAuthCode, newAuthCode, menu) {
        const siblingCount = await this.menuRepo.count({
            where: {
                appCode: menu.appCode,
                authCode: oldAuthCode,
                portalType: menu.portalType,
            },
        });
        if (siblingCount > 0) {
            if (newAuthCode) {
                await this.syncPermissionByMenu(this.menuRepo.create({
                    ...menu,
                    authCode: newAuthCode,
                }));
            }
            return;
        }
        const oldPermission = await this.permissionRepo.findOne({
            where: {
                appCode: menu.appCode,
                code: oldAuthCode,
                portalType: menu.portalType,
            },
        });
        if (!oldPermission) {
            return;
        }
        if (!newAuthCode) {
            await this.rolePermissionRepo.delete({ permissionId: oldPermission.id });
            await this.permissionRepo.delete({ id: oldPermission.id });
            return;
        }
        const newPermission = await this.permissionRepo.findOne({
            where: {
                appCode: menu.appCode,
                code: newAuthCode,
                portalType: menu.portalType,
            },
        });
        if (!newPermission) {
            oldPermission.code = newAuthCode;
            oldPermission.name = menu.title;
            oldPermission.portalType = menu.portalType;
            oldPermission.status = menu.status;
            oldPermission.type = menu.menuType;
            await this.permissionRepo.save(oldPermission);
            return;
        }
        const oldRelations = await this.rolePermissionRepo.find({
            where: { permissionId: oldPermission.id },
        });
        const newRelations = await this.rolePermissionRepo.find({
            where: { permissionId: newPermission.id },
        });
        const newRoleIds = new Set(newRelations.map((item) => String(item.roleId)));
        for (const relation of oldRelations) {
            if (newRoleIds.has(String(relation.roleId))) {
                await this.rolePermissionRepo.delete({ id: relation.id });
                continue;
            }
            relation.permissionId = newPermission.id;
            await this.rolePermissionRepo.save(relation);
        }
        newPermission.name = menu.title;
        newPermission.portalType = menu.portalType;
        newPermission.status = menu.status;
        newPermission.type = menu.menuType;
        await this.permissionRepo.save(newPermission);
        await this.permissionRepo.delete({ id: oldPermission.id });
    }
    async removePermissionByAuthCode(authCode, portalType, appCode) {
        if (!authCode) {
            return;
        }
        const siblingCount = await this.menuRepo.count({
            where: { appCode, authCode, portalType },
        });
        if (siblingCount > 0) {
            return;
        }
        const permission = await this.permissionRepo.findOne({
            where: { appCode, code: authCode, portalType },
        });
        if (!permission) {
            return;
        }
        await this.rolePermissionRepo.delete({ permissionId: permission.id });
        await this.permissionRepo.delete({ id: permission.id });
    }
    toItem(row) {
        return {
            authCode: row.authCode,
            component: row.component,
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            id: String(row.id),
            meta: {
                icon: row.icon,
                title: row.title,
            },
            name: row.name,
            orderNum: row.orderNum,
            parentId: row.parentId ? String(row.parentId) : null,
            path: row.path,
            portalType: row.portalType,
            redirect: row.redirectPath,
            status: row.status,
            type: row.menuType ?? 'menu',
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
    resolveInputPortal(input, currentPortal) {
        const requestedPortal = (0, system_utils_1.normalizePortalType)(input.portalType, currentPortal);
        const portalType = (0, system_utils_1.resolveManagedPortalType)(input.portalType, currentPortal);
        if (currentPortal !== 'admin' && requestedPortal !== currentPortal) {
            throw new common_1.BadRequestException('只能维护当前端的菜单');
        }
        return portalType;
    }
};
exports.SystemMenuService = SystemMenuService;
exports.SystemMenuService = SystemMenuService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(menu_entity_1.MenuEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(permission_entity_1.PermissionEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(role_permission_entity_1.RolePermissionEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SystemMenuService);
