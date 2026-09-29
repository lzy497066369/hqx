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
exports.RegionPolicyFileService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../../common/utils/date.util");
const upload_util_1 = require("../../../common/utils/upload.util");
const policy_collect_run_item_entity_1 = require("../../../infrastructure/database/entities/policy-collect-run-item.entity");
const policy_project_entity_1 = require("../../../infrastructure/database/entities/policy-project.entity");
const region_policy_file_entity_1 = require("../../../infrastructure/database/entities/region-policy-file.entity");
const region_entity_1 = require("../../../infrastructure/database/entities/region.entity");
const role_entity_1 = require("../../../infrastructure/database/entities/role.entity");
const user_entity_1 = require("../../../infrastructure/database/entities/user.entity");
const system_utils_1 = require("../../system/shared/system.utils");
const region_access_service_1 = require("../shared/region-access.service");
const POLICY_FILE_STATUSES = [
    'incomplete',
    'draft',
    'published',
    'archived',
    'expired',
];
const POLICY_CATEGORY_LABELS = {
    all: '全部',
    notice: '申报通知',
    other: '其他',
    publicity: '公示情况',
    reward: '奖补情况',
};
let RegionPolicyFileService = class RegionPolicyFileService {
    constructor(fileRepo, collectRunItemRepo, regionRepo, projectRepo, userRepo, roleRepo, regionAccessService) {
        this.fileRepo = fileRepo;
        this.collectRunItemRepo = collectRunItemRepo;
        this.regionRepo = regionRepo;
        this.projectRepo = projectRepo;
        this.userRepo = userRepo;
        this.roleRepo = roleRepo;
        this.regionAccessService = regionAccessService;
    }
    async list(query, request, user) {
        const rows = await this.fileRepo.find({
            order: {
                id: 'DESC',
            },
        });
        let items = rows.map((row) => this.toItem(row, request));
        const allowedRegionIds = await this.regionAccessService.getAccessibleRegionIds(user);
        if (allowedRegionIds !== null) {
            items = items.filter((item) => item.regionId && allowedRegionIds.has(item.regionId));
        }
        const title = this.getQueryValue(query.title)?.trim().toLowerCase();
        const regionId = this.getQueryValue(query.regionId);
        const projectId = this.getQueryValue(query.projectId);
        const ownerUserId = this.getQueryValue(query.ownerUserId);
        const policyCategory = this.getQueryValue(query.policyCategory);
        const status = this.getQueryValue(query.status);
        if (title) {
            items = items.filter((item) => item.title.toLowerCase().includes(title));
        }
        if (regionId) {
            const regionIds = await this.collectRegionIds(regionId);
            items = items.filter((item) => item.regionId && regionIds.has(item.regionId));
        }
        if (projectId) {
            items = items.filter((item) => item.projectId === projectId);
        }
        if (ownerUserId) {
            items = items.filter((item) => item.ownerUserId === ownerUserId);
        }
        if (policyCategory) {
            items = items.filter((item) => item.policyCategory === policyCategory);
        }
        if (status) {
            items = items.filter((item) => item.status === status);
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
    async detail(id, request, user) {
        const entity = await this.getFileOrThrow(id);
        await this.regionAccessService.assertCanAccessRegion(user, entity.regionId);
        return this.toItem(entity, request, await this.resolveAiAnalysis(entity.sourceRunItemId));
    }
    async getDefaults(query, user) {
        const regionId = this.getQueryValue(query.regionId);
        const projectId = this.getQueryValue(query.projectId);
        const region = regionId ? await this.resolveEnabledRegion(regionId) : null;
        if (region) {
            await this.regionAccessService.assertCanAccessRegion(user, region.id);
        }
        const project = projectId
            ? await this.resolveEnabledProject(projectId)
            : null;
        const owner = region ? await this.resolveOwner(undefined, region) : null;
        return {
            content: project?.basicDescription ?? null,
            ownerName: owner?.realName ?? null,
            ownerUserId: owner?.id ?? null,
            projectId: project?.id ?? null,
            projectName: project?.name ?? null,
            templateFileId: null,
            templateFileName: null,
            title: project?.name ?? null,
        };
    }
    async create(input, request, user) {
        const region = input.regionId
            ? await this.resolveEnabledRegion(input.regionId)
            : null;
        await this.regionAccessService.assertCanAccessRegion(user, region?.id, {
            allowAllForAdmin: true,
        });
        const project = await this.resolveEnabledProject(input.projectId);
        const defaults = this.getProjectDefaults(project);
        const owner = await this.resolveOwnerByRegion(region, user);
        const entity = this.fileRepo.create({
            applicationLevel: (0, system_utils_1.toNullableString)(input.applicationLevel),
            conditionText: (0, system_utils_1.toNullableString)(input.conditionText),
            content: this.resolveContent(input.content, defaults.content),
            endDate: this.normalizeDate(input.endDate),
            fileName: (0, system_utils_1.toNullableString)(input.fileName),
            fileUrl: (0, upload_util_1.normalizeStoredUploadPath)(input.fileUrl),
            materialText: (0, system_utils_1.toNullableString)(input.materialText),
            officialFileUrl: (0, system_utils_1.toNullableString)(input.officialFileUrl),
            ownerName: owner.realName,
            ownerUserId: owner.id,
            policyCategory: this.normalizePolicyCategory(input.policyCategory),
            projectId: project.id,
            projectName: project.name,
            regionId: region?.id ?? null,
            regionName: region?.name ?? '全部区域',
            remark: (0, system_utils_1.toNullableString)(input.remark),
            startDate: this.normalizeDate(input.startDate),
            status: this.normalizeStatus(input.status),
            subsidyAmountMax: this.normalizeDecimal(input.subsidyAmountMax),
            subsidyAmountMin: this.normalizeDecimal(input.subsidyAmountMin),
            subsidyText: (0, system_utils_1.toNullableString)(input.subsidyText),
            targetObjects: (0, system_utils_1.toNullableString)(input.targetObjects),
            templateFileId: (0, system_utils_1.toNullableString)(input.templateFileId),
            templateFileName: (0, system_utils_1.toNullableString)(input.templateFileName),
            title: this.resolveTitle(input.title, defaults.title),
        });
        return this.toItem(await this.fileRepo.save(entity), request);
    }
    async update(id, input, request, user) {
        const entity = await this.getFileOrThrow(id);
        await this.regionAccessService.assertCanAccessRegion(user, entity.regionId);
        let region = entity.regionId
            ? await this.regionRepo.findOne({ where: { id: entity.regionId } })
            : null;
        if (input.title !== undefined) {
            entity.title = this.resolveTitle(input.title);
        }
        if (input.regionId !== undefined) {
            region = input.regionId
                ? await this.resolveEnabledRegion(input.regionId)
                : null;
            await this.regionAccessService.assertCanAccessRegion(user, region?.id, {
                allowAllForAdmin: true,
            });
            entity.regionId = region?.id ?? null;
            entity.regionName = region?.name ?? '全部区域';
        }
        if (input.projectId !== undefined) {
            const project = await this.resolveEnabledProject(input.projectId);
            entity.projectId = project.id;
            entity.projectName = project.name;
        }
        if (input.regionId !== undefined) {
            const owner = await this.resolveOwnerByRegion(region, user);
            entity.ownerName = owner.realName;
            entity.ownerUserId = owner.id;
        }
        if (input.content !== undefined) {
            entity.content = (0, system_utils_1.toNullableString)(input.content);
        }
        if (input.startDate !== undefined) {
            entity.startDate = this.normalizeDate(input.startDate);
        }
        if (input.endDate !== undefined) {
            entity.endDate = this.normalizeDate(input.endDate);
        }
        if (input.subsidyAmountMin !== undefined) {
            entity.subsidyAmountMin = this.normalizeDecimal(input.subsidyAmountMin);
        }
        if (input.subsidyAmountMax !== undefined) {
            entity.subsidyAmountMax = this.normalizeDecimal(input.subsidyAmountMax);
        }
        if (input.subsidyText !== undefined) {
            entity.subsidyText = (0, system_utils_1.toNullableString)(input.subsidyText);
        }
        if (input.applicationLevel !== undefined) {
            entity.applicationLevel = (0, system_utils_1.toNullableString)(input.applicationLevel);
        }
        if (input.conditionText !== undefined) {
            entity.conditionText = (0, system_utils_1.toNullableString)(input.conditionText);
        }
        if (input.materialText !== undefined) {
            entity.materialText = (0, system_utils_1.toNullableString)(input.materialText);
        }
        if (input.targetObjects !== undefined) {
            entity.targetObjects = (0, system_utils_1.toNullableString)(input.targetObjects);
        }
        if (input.fileName !== undefined) {
            entity.fileName = (0, system_utils_1.toNullableString)(input.fileName);
        }
        if (input.fileUrl !== undefined) {
            entity.fileUrl = (0, upload_util_1.normalizeStoredUploadPath)(input.fileUrl);
        }
        if (input.officialFileUrl !== undefined) {
            entity.officialFileUrl = (0, system_utils_1.toNullableString)(input.officialFileUrl);
        }
        if (input.policyCategory !== undefined) {
            entity.policyCategory = this.normalizePolicyCategory(input.policyCategory);
        }
        if (input.remark !== undefined) {
            entity.remark = (0, system_utils_1.toNullableString)(input.remark);
        }
        if (input.status !== undefined) {
            entity.status = this.normalizeStatus(input.status);
        }
        if (input.templateFileId !== undefined) {
            entity.templateFileId = (0, system_utils_1.toNullableString)(input.templateFileId);
        }
        if (input.templateFileName !== undefined) {
            entity.templateFileName = (0, system_utils_1.toNullableString)(input.templateFileName);
        }
        return this.toItem(await this.fileRepo.save(entity), request);
    }
    async publish(id, request, user) {
        return this.patchStatus(id, 'published', request, user);
    }
    async archive(id, request, user) {
        return this.patchStatus(id, 'archived', request, user);
    }
    async expire(id, request, user) {
        return this.patchStatus(id, 'expired', request, user);
    }
    async markIncomplete(id, request, user) {
        return this.patchStatus(id, 'incomplete', request, user);
    }
    async remove(id, user) {
        const entity = await this.getFileOrThrow(id);
        await this.regionAccessService.assertCanAccessRegion(user, entity.regionId);
        await this.fileRepo.delete({ id: entity.id });
    }
    async resolveEnabledRegion(regionId) {
        const normalizedRegionId = (0, system_utils_1.toNullableString)(regionId);
        if (!normalizedRegionId) {
            throw new common_1.BadRequestException('所属区域不能为空');
        }
        const region = await this.regionRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(normalizedRegionId) },
        });
        if (!region) {
            throw new common_1.BadRequestException('所属区域不存在');
        }
        if (region.status !== 1) {
            throw new common_1.BadRequestException('停用区域不能创建政策文件');
        }
        return region;
    }
    async resolveEnabledProject(projectId) {
        const normalizedProjectId = (0, system_utils_1.toNullableString)(projectId);
        if (!normalizedProjectId) {
            throw new common_1.BadRequestException('统一政策项目不能为空');
        }
        const project = await this.projectRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(normalizedProjectId) },
        });
        if (!project) {
            throw new common_1.BadRequestException('统一政策项目不存在');
        }
        if (project.enabled !== 1) {
            throw new common_1.BadRequestException('统一政策项目未启用，不能引用');
        }
        return project;
    }
    async resolveOwnerByRegion(region, user) {
        const regionOwner = await this.resolveUser(region?.leaderUserId);
        if (regionOwner) {
            return regionOwner;
        }
        if (!region && this.regionAccessService.isSystemAdmin(user)) {
            return ((await this.resolveUser(String(user?.id))) ??
                (await this.resolveFallbackOwner(user)));
        }
        return this.resolveFallbackOwner(user);
    }
    async resolveOwner(userId, region) {
        return this.resolveUser(userId ?? region?.leaderUserId);
    }
    async patchStatus(id, status, request, user) {
        const entity = await this.getFileOrThrow(id);
        await this.regionAccessService.assertCanAccessRegion(user, entity.regionId);
        entity.status = status;
        return this.toItem(await this.fileRepo.save(entity), request);
    }
    normalizeStatus(value) {
        const status = value?.trim();
        if (!status) {
            return 'incomplete';
        }
        if (!POLICY_FILE_STATUSES.includes(status)) {
            throw new common_1.BadRequestException('政策文件状态不合法');
        }
        return status;
    }
    normalizePolicyCategory(value) {
        const category = value?.trim() || 'notice';
        if (!POLICY_CATEGORY_LABELS[category]) {
            throw new common_1.BadRequestException('政策文件分类不合法');
        }
        return category;
    }
    getPolicyCategoryLabel(value) {
        return POLICY_CATEGORY_LABELS[this.normalizePolicyCategory(value)];
    }
    normalizeDate(value) {
        const normalized = (0, system_utils_1.toNullableString)(value);
        if (!normalized) {
            return null;
        }
        return new Date(`${normalized.slice(0, 10)}T00:00:00+08:00`);
    }
    normalizeDecimal(value) {
        const normalized = (0, system_utils_1.toNullableString)(value);
        if (!normalized) {
            return null;
        }
        const amount = Number(normalized);
        if (!Number.isFinite(amount)) {
            throw new common_1.BadRequestException('奖补金额不合法');
        }
        return amount.toFixed(2);
    }
    async resolveUser(userId) {
        const normalizedUserId = (0, system_utils_1.toNullableString)(userId);
        if (!normalizedUserId) {
            return null;
        }
        const user = await this.userRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(normalizedUserId) },
        });
        if (!user) {
            throw new common_1.BadRequestException('负责人不存在');
        }
        if (user.status !== 1) {
            throw new common_1.BadRequestException('负责人未启用');
        }
        return user;
    }
    async getDefaultAdminUser() {
        const adminRole = await this.roleRepo.findOne({
            relations: {
                userRoles: {
                    user: true,
                },
            },
            where: {
                code: 'admin',
                status: 1,
            },
        });
        const adminUsers = adminRole?.userRoles
            ?.map((item) => item.user)
            .filter((item) => Boolean(item) && item.status === 1)
            .sort((left, right) => left.createdAt.getTime() - right.createdAt.getTime() ||
            Number(left.id) - Number(right.id)) ?? [];
        if (adminUsers.length > 0) {
            return adminUsers[0];
        }
        const adminByUsername = await this.userRepo.find({
            order: {
                id: 'ASC',
            },
            where: {
                status: 1,
                username: 'admin',
            },
        });
        if (adminByUsername.length > 0) {
            return adminByUsername[0];
        }
        throw new common_1.BadRequestException('未找到启用的系统管理员用户');
    }
    async resolveFallbackOwner(user) {
        try {
            return await this.getDefaultAdminUser();
        }
        catch {
            const currentUser = await this.resolveUser(user?.id === undefined ? null : String(user.id));
            if (currentUser) {
                return currentUser;
            }
            throw new common_1.BadRequestException('未找到可用的默认负责人');
        }
    }
    getQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    async getFileOrThrow(id) {
        const entity = await this.fileRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!entity) {
            throw new common_1.NotFoundException('政策文件不存在');
        }
        return entity;
    }
    getProjectDefaults(project) {
        return {
            content: project.basicDescription ?? null,
            title: project.name,
        };
    }
    resolveTitle(value, fallback) {
        const title = ((0, system_utils_1.toNullableString)(value) ?? fallback ?? '').trim();
        if (!title) {
            throw new common_1.BadRequestException('政策文件标题不能为空');
        }
        return title;
    }
    resolveContent(value, fallback) {
        if (value !== undefined) {
            return (0, system_utils_1.toNullableString)(value);
        }
        return (0, system_utils_1.toNullableString)(fallback);
    }
    async collectRegionIds(rootRegionId) {
        const rows = await this.regionRepo.find({
            order: {
                id: 'ASC',
            },
        });
        const childrenMap = new Map();
        rows.forEach((row) => {
            const parentId = row.parentId ? String(row.parentId) : '';
            if (!childrenMap.has(parentId)) {
                childrenMap.set(parentId, []);
            }
            childrenMap.get(parentId)?.push(String(row.id));
        });
        const ids = new Set();
        const queue = [rootRegionId];
        while (queue.length > 0) {
            const currentId = queue.shift();
            if (!currentId || ids.has(currentId)) {
                continue;
            }
            ids.add(currentId);
            const children = childrenMap.get(currentId) ?? [];
            children.forEach((childId) => queue.push(childId));
        }
        return ids;
    }
    toItem(row, request, aiAnalysis = null) {
        return {
            aiAnalysis,
            aiConfidence: row.aiConfidence,
            applicationLevel: row.applicationLevel,
            conditionText: row.conditionText,
            content: row.content,
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            documentNo: row.documentNo,
            endDate: this.formatDate(row.endDate),
            fileName: row.fileName,
            fileUrl: (0, upload_util_1.buildUploadPublicUrl)(row.fileUrl, request),
            id: String(row.id),
            importedByAi: row.importedByAi,
            issuingAgency: row.issuingAgency,
            materialText: row.materialText,
            officialFileUrl: row.officialFileUrl,
            officialPublishDate: this.formatDate(row.officialPublishDate),
            officialSourceName: row.officialSourceName,
            ownerName: row.ownerName,
            ownerUserId: row.ownerUserId,
            policyCategory: this.normalizePolicyCategory(row.policyCategory),
            policyCategoryName: this.getPolicyCategoryLabel(row.policyCategory),
            projectId: row.projectId,
            projectName: row.projectName,
            regionId: row.regionId,
            regionName: row.regionName,
            remark: row.remark,
            sourceRunItemId: row.sourceRunItemId
                ? String(row.sourceRunItemId)
                : null,
            startDate: this.formatDate(row.startDate),
            status: row.status,
            subsidyAmountMax: row.subsidyAmountMax,
            subsidyAmountMin: row.subsidyAmountMin,
            subsidyText: row.subsidyText,
            targetObjects: row.targetObjects,
            templateFileId: row.templateFileId,
            templateFileName: row.templateFileName,
            title: row.title,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
    async resolveAiAnalysis(sourceRunItemId) {
        if (!sourceRunItemId) {
            return null;
        }
        const item = await this.collectRunItemRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(sourceRunItemId) },
        });
        if (!item) {
            return null;
        }
        return {
            aiReason: item.aiReason,
            aiTaskId: item.aiTaskId ? String(item.aiTaskId) : null,
            officialConfidence: item.officialConfidence,
            officialVerified: item.officialVerified,
            rawText: item.rawText,
            sourceRunItemId: String(item.id),
            structuredResult: this.parseJson(item.structuredResult),
            summary: item.summary,
        };
    }
    parseJson(value) {
        if (!value) {
            return null;
        }
        try {
            return JSON.parse(value);
        }
        catch {
            return null;
        }
    }
    formatDate(value) {
        if (!value) {
            return null;
        }
        return (0, date_util_1.formatDateTimeInBjt)(value).slice(0, 10);
    }
};
exports.RegionPolicyFileService = RegionPolicyFileService;
exports.RegionPolicyFileService = RegionPolicyFileService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(region_policy_file_entity_1.RegionPolicyFileEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(policy_collect_run_item_entity_1.PolicyCollectRunItemEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(region_entity_1.RegionEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(policy_project_entity_1.PolicyProjectEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __param(5, (0, typeorm_1.InjectRepository)(role_entity_1.RoleEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        region_access_service_1.RegionAccessService])
], RegionPolicyFileService);
