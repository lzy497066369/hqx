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
exports.EnterpriseProfileService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const iam_company_scope_service_1 = require("../../../common/auth/iam-company-scope.service");
const date_util_1 = require("../../../common/utils/date.util");
const enterprise_entity_1 = require("../../../infrastructure/database/entities/enterprise.entity");
const client_declaration_entity_1 = require("../../../infrastructure/database/entities/client-declaration.entity");
const enterprise_owner_entity_1 = require("../../../infrastructure/database/entities/enterprise-owner.entity");
const enterprise_teacher_entity_1 = require("../../../infrastructure/database/entities/enterprise-teacher.entity");
const enterprise_profile_stat_entity_1 = require("../../../infrastructure/database/entities/enterprise-profile-stat.entity");
const system_utils_1 = require("../../system/shared/system.utils");
const enterprise_account_service_1 = require("../shared/enterprise-account.service");
const teacher_service_1 = require("../teacher/teacher.service");
const profile_completeness_1 = require("./profile-completeness");
let EnterpriseProfileService = class EnterpriseProfileService {
    constructor(enterpriseRepo, declarationRepo, enterpriseOwnerRepo, enterpriseTeacherRepo, profileStatRepo, accountService, teacherService, iamCompanyScope) {
        this.enterpriseRepo = enterpriseRepo;
        this.declarationRepo = declarationRepo;
        this.enterpriseOwnerRepo = enterpriseOwnerRepo;
        this.enterpriseTeacherRepo = enterpriseTeacherRepo;
        this.profileStatRepo = profileStatRepo;
        this.accountService = accountService;
        this.teacherService = teacherService;
        this.iamCompanyScope = iamCompanyScope;
    }
    async list(query, currentUser) {
        const rows = await this.enterpriseRepo.find({
            order: {
                updatedAt: 'DESC',
                id: 'DESC',
            },
        });
        let items = rows.map((row) => this.toItem(row));
        const scopedEnterpriseIds = await this.getScopedEnterpriseIds(currentUser);
        if (scopedEnterpriseIds) {
            items = items.filter((item) => scopedEnterpriseIds.has(item.id));
        }
        const name = this.getQueryValue(query.name)?.trim().toLowerCase();
        const creditCode = this.getQueryValue(query.creditCode)?.trim().toLowerCase();
        const industry = this.getQueryValue(query.industry)?.trim().toLowerCase();
        const enterpriseType = this.getQueryValue(query.enterpriseType)?.trim().toLowerCase();
        const profileStatus = this.getQueryValue(query.profileStatus)?.trim().toLowerCase();
        const incomplete = this.getQueryValue(query.incomplete) === '1';
        const status = this.getQueryValue(query.status);
        if (name) {
            items = items.filter((item) => item.name.toLowerCase().includes(name) ||
                (item.shortName ?? '').toLowerCase().includes(name));
        }
        if (creditCode) {
            items = items.filter((item) => item.creditCode.toLowerCase().includes(creditCode));
        }
        if (industry) {
            items = items.filter((item) => (item.industry ?? '').toLowerCase().includes(industry));
        }
        if (enterpriseType) {
            items = items.filter((item) => (item.enterpriseType ?? '').toLowerCase().includes(enterpriseType));
        }
        if (profileStatus) {
            items = items.filter((item) => item.profileStatus.toLowerCase() === profileStatus);
        }
        if (status !== undefined) {
            items = items.filter((item) => String(item.status) === status);
        }
        if (incomplete) {
            const stats = await this.profileStatRepo.find({
                where: { enterpriseId: (0, typeorm_2.In)(items.map((item) => item.id)) },
            });
            const completenessByEnterpriseId = new Map(stats.map((item) => [String(item.enterpriseId), item.completenessRate]));
            items = items.filter((item) => (0, profile_completeness_1.isEnterpriseProfileIncomplete)(item.profileStatus, completenessByEnterpriseId.get(item.id)));
        }
        const page = Math.max(Number(this.getQueryValue(query.page) ?? 1), 1);
        const pageSizeValue = this.getQueryValue(query.pageSize);
        const pageSize = Math.max(Number((pageSizeValue ?? items.length) || 10), 1);
        const start = (page - 1) * pageSize;
        return {
            items: await this.withDeclarationProjects(items.slice(start, start + pageSize)),
            total: items.length,
        };
    }
    async detail(id, currentUser) {
        const entity = await this.requireEnterprise(id);
        await this.assertEnterpriseVisible(entity.id, currentUser);
        return this.toItem(entity);
    }
    async create(input, creator) {
        const contactName = this.normalizeRequiredText(input.contactName ?? undefined, '联系人不能为空');
        const contactPhone = this.normalizeRequiredText(input.contactPhone ?? undefined, '联系电话不能为空');
        const contactEmail = this.normalizeRequiredText(input.contactEmail ?? undefined, '联系邮箱不能为空');
        const entity = this.enterpriseRepo.create({
            address: (0, system_utils_1.toNullableString)(input.address),
            city: (0, system_utils_1.toNullableString)(input.city),
            code: this.generateInternalCode(),
            contactEmail,
            contactName,
            contactPhone,
            creditCode: this.normalizeRequiredText(input.creditCode, '统一社会信用代码不能为空'),
            district: (0, system_utils_1.toNullableString)(input.district),
            enterpriseType: (0, system_utils_1.toNullableString)(input.enterpriseType),
            industry: (0, system_utils_1.toNullableString)(input.industry),
            legalPerson: (0, system_utils_1.toNullableString)(input.legalPerson),
            name: this.normalizeRequiredText(input.name, '企业名称不能为空'),
            profileStatus: this.normalizeProfileStatus(input.profileStatus, 'draft'),
            province: (0, system_utils_1.toNullableString)(input.province),
            remark: (0, system_utils_1.toNullableString)(input.remark),
            shortName: (0, system_utils_1.toNullableString)(input.shortName),
            source: (0, system_utils_1.toNullableString)(input.source),
            status: this.normalizeEnabled(input.status, 1),
        });
        await this.ensureCreditCodeAvailable(entity.creditCode);
        let savedEnterprise;
        let savedUser;
        try {
            savedEnterprise = await this.enterpriseRepo.save(entity);
            savedUser = await this.accountService.createAccount({
                email: contactEmail,
                name: contactName,
                password: contactPhone,
                phone: contactPhone,
                remark: `${savedEnterprise.name}默认主账号`,
                status: 1,
                username: contactPhone,
            }, 'enterprise_owner');
            await this.enterpriseOwnerRepo.save(this.enterpriseOwnerRepo.create({
                enterpriseId: savedEnterprise.id,
                remark: '默认主账号',
                status: 1,
                userId: savedUser.id,
            }));
            await this.teacherService.ensureDefaultTeacherForEnterprise(savedEnterprise.id, creator);
            return this.toItem(savedEnterprise);
        }
        catch (error) {
            if (savedUser) {
                await this.accountService.removeAccount(savedUser);
            }
            if (savedEnterprise) {
                await this.enterpriseRepo.delete({ id: savedEnterprise.id });
            }
            throw error;
        }
    }
    async update(id, input, currentUser) {
        const entity = await this.requireEnterprise(id);
        await this.assertEnterpriseVisible(entity.id, currentUser);
        if (input.name !== undefined) {
            entity.name = this.normalizeRequiredText(input.name, '企业名称不能为空');
        }
        if (input.creditCode !== undefined) {
            entity.creditCode = this.normalizeRequiredText(input.creditCode, '统一社会信用代码不能为空');
        }
        if (input.shortName !== undefined) {
            entity.shortName = (0, system_utils_1.toNullableString)(input.shortName);
        }
        if (input.legalPerson !== undefined) {
            entity.legalPerson = (0, system_utils_1.toNullableString)(input.legalPerson);
        }
        if (input.contactName !== undefined) {
            entity.contactName = (0, system_utils_1.toNullableString)(input.contactName);
        }
        if (input.contactPhone !== undefined) {
            entity.contactPhone = (0, system_utils_1.toNullableString)(input.contactPhone);
        }
        if (input.contactEmail !== undefined) {
            entity.contactEmail = (0, system_utils_1.toNullableString)(input.contactEmail);
        }
        if (input.industry !== undefined) {
            entity.industry = (0, system_utils_1.toNullableString)(input.industry);
        }
        if (input.enterpriseType !== undefined) {
            entity.enterpriseType = (0, system_utils_1.toNullableString)(input.enterpriseType);
        }
        if (input.province !== undefined) {
            entity.province = (0, system_utils_1.toNullableString)(input.province);
        }
        if (input.city !== undefined) {
            entity.city = (0, system_utils_1.toNullableString)(input.city);
        }
        if (input.district !== undefined) {
            entity.district = (0, system_utils_1.toNullableString)(input.district);
        }
        if (input.address !== undefined) {
            entity.address = (0, system_utils_1.toNullableString)(input.address);
        }
        if (input.profileStatus !== undefined) {
            entity.profileStatus = this.normalizeProfileStatus(input.profileStatus, entity.profileStatus);
        }
        if (input.status !== undefined) {
            entity.status = this.normalizeEnabled(input.status, entity.status);
        }
        if (input.source !== undefined) {
            entity.source = (0, system_utils_1.toNullableString)(input.source);
        }
        if (input.remark !== undefined) {
            entity.remark = (0, system_utils_1.toNullableString)(input.remark);
        }
        await this.ensureCreditCodeAvailable(entity.creditCode, entity.id);
        return this.toItem(await this.enterpriseRepo.save(entity));
    }
    async remove(id, currentUser) {
        const entity = await this.requireEnterprise(id);
        await this.assertEnterpriseVisible(entity.id, currentUser);
        await this.enterpriseRepo.delete({ id: entity.id });
    }
    isProjectTeacherScoped(user) {
        return Boolean(user &&
            user.portal === 'admin' &&
            user.roles.includes('project_teacher') &&
            !user.roles.includes('admin'));
    }
    async getScopedEnterpriseIds(user) {
        if (user && this.iamCompanyScope.isEnabled()) {
            return this.iamCompanyScope.getScopedEnterpriseIds(user);
        }
        if (!this.isProjectTeacherScoped(user)) {
            return null;
        }
        const bindings = await this.enterpriseTeacherRepo.find({
            where: {
                status: 1,
                teacherUserId: (0, system_utils_1.toStringId)(user.id),
            },
        });
        return new Set(bindings.map((item) => String(item.enterpriseId)));
    }
    async assertEnterpriseVisible(enterpriseId, user) {
        const scopedEnterpriseIds = await this.getScopedEnterpriseIds(user);
        if (scopedEnterpriseIds && !scopedEnterpriseIds.has(String(enterpriseId))) {
            throw new common_1.ForbiddenException('只能访问自己负责的企业');
        }
    }
    async requireEnterprise(id) {
        const entity = await this.enterpriseRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!entity) {
            throw new common_1.NotFoundException('企业资料不存在');
        }
        return entity;
    }
    async ensureCreditCodeAvailable(creditCode, excludeId) {
        const existing = await this.enterpriseRepo.findOne({
            where: { creditCode },
        });
        if (existing && String(existing.id) !== String(excludeId ?? '')) {
            throw new common_1.BadRequestException('统一社会信用代码已存在');
        }
    }
    getQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    normalizeRequiredText(value, message) {
        const normalized = value?.trim();
        if (!normalized) {
            throw new common_1.BadRequestException(message);
        }
        return normalized;
    }
    normalizeEnabled(value, fallback) {
        const enabled = (0, system_utils_1.toNumber)(value, fallback);
        if (enabled !== 0 && enabled !== 1) {
            throw new common_1.BadRequestException('启用状态不合法');
        }
        return enabled;
    }
    normalizeProfileStatus(value, fallback) {
        const normalized = value?.trim() || fallback;
        const allowed = new Set([
            'draft',
            'pending_review',
            'approved',
            'rejected',
            'need_resubmit',
        ]);
        if (!allowed.has(normalized)) {
            throw new common_1.BadRequestException('资料状态不合法');
        }
        return normalized;
    }
    generateInternalCode() {
        return `ENTERPRISE_${Date.now()}_${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    }
    toItem(row) {
        return {
            address: row.address,
            city: row.city,
            contactEmail: row.contactEmail,
            contactName: row.contactName,
            contactPhone: row.contactPhone,
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            creditCode: row.creditCode,
            declarationProjects: [],
            district: row.district,
            enterpriseType: row.enterpriseType,
            id: String(row.id),
            industry: row.industry,
            legalPerson: row.legalPerson,
            name: row.name,
            profileStatus: row.profileStatus,
            province: row.province,
            remark: row.remark,
            shortName: row.shortName,
            source: row.source,
            status: row.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
    async withDeclarationProjects(items) {
        if (!items.length)
            return items;
        const rows = await this.declarationRepo.find({
            order: { updatedAt: 'DESC', id: 'DESC' },
            where: { enterpriseId: (0, typeorm_2.In)(items.map((item) => item.id)) },
        });
        const projectsByEnterpriseId = new Map();
        for (const row of rows) {
            const projects = projectsByEnterpriseId.get(String(row.enterpriseId)) ?? [];
            if (!projects.includes(row.projectName))
                projects.push(row.projectName);
            projectsByEnterpriseId.set(String(row.enterpriseId), projects);
        }
        return items.map((item) => ({
            ...item,
            declarationProjects: projectsByEnterpriseId.get(item.id) ?? [],
        }));
    }
};
exports.EnterpriseProfileService = EnterpriseProfileService;
exports.EnterpriseProfileService = EnterpriseProfileService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(enterprise_entity_1.EnterpriseEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(client_declaration_entity_1.ClientDeclarationEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(enterprise_owner_entity_1.EnterpriseOwnerEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(enterprise_teacher_entity_1.EnterpriseTeacherEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(enterprise_profile_stat_entity_1.EnterpriseProfileStatEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        enterprise_account_service_1.EnterpriseAccountService,
        teacher_service_1.EnterpriseTeacherService,
        iam_company_scope_service_1.IamCompanyScopeService])
], EnterpriseProfileService);
