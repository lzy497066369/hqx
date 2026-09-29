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
exports.PolicyRegionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../../common/utils/date.util");
const region_entity_1 = require("../../../infrastructure/database/entities/region.entity");
const region_policy_file_entity_1 = require("../../../infrastructure/database/entities/region-policy-file.entity");
const user_entity_1 = require("../../../infrastructure/database/entities/user.entity");
const system_utils_1 = require("../../system/shared/system.utils");
const region_access_service_1 = require("../shared/region-access.service");
const REGION_LEVELS = ['province', 'city', 'district'];
let PolicyRegionService = class PolicyRegionService {
    constructor(regionRepo, fileRepo, userRepo, regionAccessService) {
        this.regionRepo = regionRepo;
        this.fileRepo = fileRepo;
        this.userRepo = userRepo;
        this.regionAccessService = regionAccessService;
    }
    async list(query, user) {
        return this.findList(query, user);
    }
    async tree(query, user) {
        const items = await this.findList(query, user);
        return (0, system_utils_1.buildTree)(items, (left, right) => left.sortNum - right.sortNum || left.id.localeCompare(right.id));
    }
    async create(input) {
        const name = input.name?.trim();
        if (!name) {
            throw new common_1.BadRequestException('区域名称不能为空');
        }
        const level = this.normalizeLevel(input.level);
        const parentId = await this.resolveParentId(level, input.parentId);
        const leader = await this.resolveUser(input.leaderUserId);
        const entity = this.regionRepo.create({
            leaderName: leader?.realName ?? null,
            leaderUserId: leader?.id ?? null,
            level,
            name,
            parentId,
            remark: (0, system_utils_1.toNullableString)(input.remark),
            sortNum: (0, system_utils_1.toNumber)(input.sortNum, 0),
            status: this.normalizeStatus(input.status, 1),
        });
        return this.toItem(await this.regionRepo.save(entity));
    }
    async update(id, input) {
        const entity = await this.regionRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!entity) {
            throw new common_1.NotFoundException('区域不存在');
        }
        const previousName = entity.name;
        if (input.name !== undefined) {
            const name = input.name.trim();
            if (!name) {
                throw new common_1.BadRequestException('区域名称不能为空');
            }
            entity.name = name;
        }
        if (input.level !== undefined || input.parentId !== undefined) {
            const nextLevel = input.level === undefined ? entity.level : this.normalizeLevel(input.level);
            await this.assertChildrenMatchLevel(String(entity.id), nextLevel);
            entity.parentId = await this.resolveParentId(nextLevel, input.parentId ?? entity.parentId, entity);
            entity.level = nextLevel;
        }
        if (input.leaderUserId !== undefined) {
            const leader = await this.resolveUser(input.leaderUserId);
            entity.leaderName = leader?.realName ?? null;
            entity.leaderUserId = leader?.id ?? null;
        }
        if (input.remark !== undefined) {
            entity.remark = (0, system_utils_1.toNullableString)(input.remark);
        }
        if (input.sortNum !== undefined) {
            entity.sortNum = (0, system_utils_1.toNumber)(input.sortNum, entity.sortNum);
        }
        if (input.status !== undefined) {
            entity.status = this.normalizeStatus(input.status, entity.status);
        }
        const saved = await this.regionRepo.save(entity);
        if (saved.name !== previousName) {
            await this.fileRepo.update({ regionId: saved.id }, { regionName: saved.name });
        }
        return this.toItem(saved);
    }
    async remove(id) {
        const entity = await this.regionRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!entity) {
            throw new common_1.NotFoundException('区域不存在');
        }
        const childCount = await this.regionRepo.count({ where: { parentId: entity.id } });
        if (childCount > 0) {
            throw new common_1.BadRequestException('请先删除子区域');
        }
        const fileCount = await this.fileRepo.count({ where: { regionId: entity.id } });
        if (fileCount > 0) {
            throw new common_1.BadRequestException('请先删除该区域下的政策文件');
        }
        await this.regionRepo.delete({ id: entity.id });
    }
    async findList(query, user) {
        const rows = await this.regionRepo.find({
            order: {
                sortNum: 'ASC',
                id: 'ASC',
            },
        });
        let items = rows.map((row) => this.toItem(row));
        const accessibleIds = await this.regionAccessService.getAccessibleRegionIds(user);
        if (accessibleIds !== null) {
            items = items.filter((item) => accessibleIds.has(item.id));
        }
        const name = this.getQueryValue(query.name)?.trim().toLowerCase();
        const level = this.getQueryValue(query.level)?.trim();
        const status = this.getQueryValue(query.status);
        if (name) {
            items = items.filter((item) => item.name.toLowerCase().includes(name));
        }
        if (level) {
            items = items.filter((item) => item.level === level);
        }
        if (status !== undefined) {
            items = items.filter((item) => String(item.status) === status);
        }
        return items;
    }
    normalizeLevel(value) {
        if (!value || !REGION_LEVELS.includes(value)) {
            throw new common_1.BadRequestException('区域级别只能是 province、city、district');
        }
        return value;
    }
    normalizeStatus(value, fallback) {
        const status = (0, system_utils_1.toNumber)(value, fallback);
        if (status !== 0 && status !== 1) {
            throw new common_1.BadRequestException('启停状态只能是 0 或 1');
        }
        return status;
    }
    async resolveParentId(level, parentId, current) {
        const normalizedParentId = (0, system_utils_1.toNullableString)(parentId);
        if (level === 'province') {
            if (normalizedParentId) {
                throw new common_1.BadRequestException('省级区域不能选择上级区域');
            }
            return null;
        }
        if (!normalizedParentId) {
            throw new common_1.BadRequestException(level === 'city' ? '市级区域必须选择省级上级' : '区级区域必须选择市级上级');
        }
        if (current && normalizedParentId === String(current.id)) {
            throw new common_1.BadRequestException('上级区域不能选择自己');
        }
        const parent = await this.regionRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(normalizedParentId) } });
        if (!parent) {
            throw new common_1.BadRequestException('上级区域不存在');
        }
        if (level === 'city' && parent.level !== 'province') {
            throw new common_1.BadRequestException('市级区域的上级必须是省级区域');
        }
        if (level === 'district' && parent.level !== 'city') {
            throw new common_1.BadRequestException('区级区域的上级必须是市级区域');
        }
        if (current) {
            await this.assertNotDescendantParent(String(current.id), normalizedParentId);
        }
        return normalizedParentId;
    }
    async assertNotDescendantParent(currentId, parentId) {
        const rows = await this.regionRepo.find({
            order: {
                id: 'ASC',
            },
        });
        const parentMap = new Map(rows.map((row) => [String(row.id), row.parentId ? String(row.parentId) : null]));
        let cursor = parentId;
        while (cursor) {
            if (cursor === currentId) {
                throw new common_1.BadRequestException('上级区域不能选择当前区域或其子区域');
            }
            cursor = parentMap.get(cursor) ?? null;
        }
    }
    async assertChildrenMatchLevel(currentId, level) {
        const children = await this.regionRepo.find({
            order: {
                sortNum: 'ASC',
                id: 'ASC',
            },
            where: { parentId: (0, system_utils_1.toStringId)(currentId) },
        });
        if (children.length === 0) {
            return;
        }
        if (level === 'district') {
            throw new common_1.BadRequestException('区级区域不能包含下级区域');
        }
        const expectedChildLevel = level === 'province' ? 'city' : 'district';
        const invalidChild = children.find((child) => child.level !== expectedChildLevel);
        if (invalidChild) {
            throw new common_1.BadRequestException(level === 'province' ? '省级区域下只能挂市级区域' : '市级区域下只能挂区级区域');
        }
    }
    async resolveUser(userId) {
        const normalizedUserId = (0, system_utils_1.toNullableString)(userId);
        if (!normalizedUserId) {
            return null;
        }
        const user = await this.userRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(normalizedUserId) } });
        if (!user) {
            throw new common_1.BadRequestException('负责人不存在');
        }
        if (user.status !== 1) {
            throw new common_1.BadRequestException('负责人未启用');
        }
        return user;
    }
    getQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    toItem(row) {
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            id: String(row.id),
            leaderName: row.leaderName,
            leaderUserId: row.leaderUserId,
            level: row.level,
            name: row.name,
            parentId: row.parentId ? String(row.parentId) : null,
            remark: row.remark,
            sortNum: row.sortNum,
            status: row.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
};
exports.PolicyRegionService = PolicyRegionService;
exports.PolicyRegionService = PolicyRegionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(region_entity_1.RegionEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(region_policy_file_entity_1.RegionPolicyFileEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        region_access_service_1.RegionAccessService])
], PolicyRegionService);
