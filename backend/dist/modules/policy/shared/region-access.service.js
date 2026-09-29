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
exports.RegionAccessService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const region_entity_1 = require("../../../infrastructure/database/entities/region.entity");
const system_utils_1 = require("../../system/shared/system.utils");
let RegionAccessService = class RegionAccessService {
    constructor(regionRepo) {
        this.regionRepo = regionRepo;
    }
    isSystemAdmin(user) {
        return Boolean(user?.roles?.includes('admin'));
    }
    async getAccessibleRegionIds(user) {
        if (this.isSystemAdmin(user)) {
            return null;
        }
        if (!user?.id) {
            return new Set();
        }
        const rows = await this.regionRepo.find({
            order: { id: 'ASC' },
            where: { status: 1 },
        });
        const ownedIds = rows
            .filter((row) => String(row.leaderUserId ?? '') === String(user.id))
            .map((row) => String(row.id));
        return this.collectDescendantIds(rows, ownedIds);
    }
    async assertHasRegionAccess(user) {
        const accessibleIds = await this.getAccessibleRegionIds(user);
        if (accessibleIds !== null && accessibleIds.size === 0) {
            throw new common_1.ForbiddenException('当前用户不是区域负责人，不能管理区域政策数据');
        }
    }
    async assertCanAccessRegion(user, regionId, options = {}) {
        if (this.isSystemAdmin(user)) {
            if (!regionId && !options.allowAllForAdmin) {
                throw new common_1.ForbiddenException('请选择具体区域');
            }
            return;
        }
        if (!regionId) {
            throw new common_1.ForbiddenException('区域负责人不能操作全部区域');
        }
        const accessibleIds = await this.getAccessibleRegionIds(user);
        if (!accessibleIds?.has(String(regionId))) {
            throw new common_1.ForbiddenException('只能管理自己负责区域及下级区域的数据');
        }
    }
    async filterRegionIdsForUser(user, regionIds) {
        const accessibleIds = await this.getAccessibleRegionIds(user);
        if (accessibleIds === null) {
            return new Set(regionIds);
        }
        return new Set(regionIds.filter((regionId) => regionId && accessibleIds.has(String(regionId))));
    }
    async getRegionOrThrow(id) {
        const entity = await this.regionRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!entity) {
            throw new common_1.ForbiddenException('区域不存在或无权访问');
        }
        return entity;
    }
    collectDescendantIds(rows, rootIds) {
        const childrenMap = new Map();
        rows.forEach((row) => {
            const parentId = row.parentId ? String(row.parentId) : '';
            if (!childrenMap.has(parentId)) {
                childrenMap.set(parentId, []);
            }
            childrenMap.get(parentId)?.push(String(row.id));
        });
        const ids = new Set();
        const queue = [...rootIds];
        while (queue.length > 0) {
            const id = queue.shift();
            if (!id || ids.has(id)) {
                continue;
            }
            ids.add(id);
            for (const childId of childrenMap.get(id) ?? []) {
                queue.push(childId);
            }
        }
        return ids;
    }
};
exports.RegionAccessService = RegionAccessService;
exports.RegionAccessService = RegionAccessService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(region_entity_1.RegionEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], RegionAccessService);
