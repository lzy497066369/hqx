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
exports.EnterpriseUserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../../common/utils/date.util");
const enterprise_entity_1 = require("../../../infrastructure/database/entities/enterprise.entity");
const enterprise_teacher_entity_1 = require("../../../infrastructure/database/entities/enterprise-teacher.entity");
const enterprise_user_entity_1 = require("../../../infrastructure/database/entities/enterprise-user.entity");
const system_utils_1 = require("../../system/shared/system.utils");
const enterprise_account_service_1 = require("../shared/enterprise-account.service");
let EnterpriseUserService = class EnterpriseUserService {
    constructor(enterpriseUserRepo, enterpriseRepo, enterpriseTeacherRepo, accountService) {
        this.enterpriseUserRepo = enterpriseUserRepo;
        this.enterpriseRepo = enterpriseRepo;
        this.enterpriseTeacherRepo = enterpriseTeacherRepo;
        this.accountService = accountService;
    }
    async list(query, currentUser) {
        const rows = await this.enterpriseUserRepo.find({
            order: { id: 'DESC' },
            relations: {
                enterprise: true,
                user: true,
            },
        });
        let items = rows.map((row) => this.toItem(row));
        const scopedEnterpriseIds = await this.getScopedEnterpriseIds(currentUser);
        if (scopedEnterpriseIds) {
            items = items.filter((item) => scopedEnterpriseIds.has(item.enterpriseId));
        }
        const enterpriseId = this.getQueryValue(query.enterpriseId);
        const name = this.getQueryValue(query.name)?.trim().toLowerCase();
        const username = this.getQueryValue(query.username)?.trim().toLowerCase();
        const status = this.getQueryValue(query.status);
        if (enterpriseId) {
            items = items.filter((item) => item.enterpriseId === enterpriseId);
        }
        if (name) {
            items = items.filter((item) => item.name.toLowerCase().includes(name));
        }
        if (username) {
            items = items.filter((item) => item.username.toLowerCase().includes(username));
        }
        if (status !== undefined) {
            items = items.filter((item) => String(item.status) === status);
        }
        const page = Math.max(Number(this.getQueryValue(query.page) ?? 1), 1);
        const pageSizeValue = this.getQueryValue(query.pageSize);
        const pageSize = Math.max(Number((pageSizeValue ?? items.length) || 10), 1);
        const start = (page - 1) * pageSize;
        return { items: items.slice(start, start + pageSize), total: items.length };
    }
    async detail(id, currentUser) {
        const binding = await this.requireEnterpriseUser(id);
        await this.assertEnterpriseVisible(binding.enterpriseId, currentUser);
        return this.toItem(binding);
    }
    async create(input, currentUser) {
        const enterprise = await this.requireEnterprise(input.enterpriseId);
        await this.assertEnterpriseVisible(enterprise.id, currentUser);
        const isDefault = this.normalizeFlag(input.isDefault, 0);
        const user = await this.accountService.createAccount(input, 'enterprise_user');
        try {
            if (isDefault === 1) {
                await this.clearDefaultUsers(enterprise.id);
            }
            const binding = await this.enterpriseUserRepo.save(this.enterpriseUserRepo.create({
                enterpriseId: enterprise.id,
                isDefault,
                remark: input.remark ?? null,
                status: this.normalizeStatus(input.status, 1),
                userId: user.id,
            }));
            return this.detail(binding.id, currentUser);
        }
        catch (error) {
            await this.accountService.removeAccount(user);
            throw error;
        }
    }
    async update(id, input, currentUser) {
        const binding = await this.requireEnterpriseUser(id);
        await this.assertEnterpriseVisible(binding.enterpriseId, currentUser);
        if (input.enterpriseId !== undefined) {
            const enterprise = await this.requireEnterprise(input.enterpriseId);
            await this.assertEnterpriseVisible(enterprise.id, currentUser);
            binding.enterpriseId = enterprise.id;
        }
        if (input.status !== undefined) {
            binding.status = this.normalizeStatus(input.status, binding.status);
        }
        if (input.isDefault !== undefined) {
            binding.isDefault = this.normalizeFlag(input.isDefault, binding.isDefault);
        }
        if (input.remark !== undefined) {
            binding.remark = input.remark ?? null;
        }
        await this.accountService.updateAccount(binding.user, input, 'enterprise_user');
        if (binding.isDefault === 1) {
            await this.clearDefaultUsers(binding.enterpriseId, binding.id);
        }
        await this.enterpriseUserRepo.save(binding);
        return this.detail(binding.id, currentUser);
    }
    async resetPassword(id, currentUser) {
        const binding = await this.requireEnterpriseUser(id);
        await this.assertEnterpriseVisible(binding.enterpriseId, currentUser);
        await this.accountService.resetPassword(binding.user);
    }
    async remove(id, currentUser) {
        const binding = await this.requireEnterpriseUser(id);
        await this.assertEnterpriseVisible(binding.enterpriseId, currentUser);
        await this.enterpriseUserRepo.delete({ id: binding.id });
        await this.accountService.removeAccount(binding.user);
    }
    isProjectTeacherScoped(user) {
        return Boolean(user &&
            user.portal === 'admin' &&
            user.roles.includes('project_teacher') &&
            !user.roles.includes('admin'));
    }
    async getScopedEnterpriseIds(user) {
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
        if (!id) {
            throw new common_1.BadRequestException('所属企业不能为空');
        }
        const enterprise = await this.enterpriseRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!enterprise) {
            throw new common_1.BadRequestException('所属企业不存在');
        }
        return enterprise;
    }
    async requireEnterpriseUser(id) {
        const binding = await this.enterpriseUserRepo.findOne({
            relations: {
                enterprise: true,
                user: true,
            },
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!binding) {
            throw new common_1.NotFoundException('企业用户不存在');
        }
        return binding;
    }
    getQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    normalizeStatus(value, fallback) {
        const status = (0, system_utils_1.toNumber)(value, fallback);
        if (status !== 0 && status !== 1) {
            throw new common_1.BadRequestException('绑定状态不合法');
        }
        return status;
    }
    normalizeFlag(value, fallback) {
        const flag = (0, system_utils_1.toNumber)(value, fallback);
        if (flag !== 0 && flag !== 1) {
            throw new common_1.BadRequestException('默认标记不合法');
        }
        return flag;
    }
    async clearDefaultUsers(enterpriseId, excludeId) {
        const rows = await this.enterpriseUserRepo.find({
            where: {
                enterpriseId,
                isDefault: 1,
            },
        });
        const updates = rows
            .filter((row) => String(row.id) !== String(excludeId ?? ''))
            .map((row) => this.enterpriseUserRepo.update({ id: row.id }, {
            isDefault: 0,
        }));
        await Promise.all(updates);
    }
    toItem(row) {
        const user = row.user;
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            email: user.email,
            enterpriseId: String(row.enterpriseId),
            enterpriseName: row.enterprise?.name ?? '-',
            id: String(row.id),
            isDefault: row.isDefault,
            name: user.realName,
            phone: user.phone,
            remark: row.remark,
            status: row.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
            userId: String(row.userId),
            username: user.username,
        };
    }
};
exports.EnterpriseUserService = EnterpriseUserService;
exports.EnterpriseUserService = EnterpriseUserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(enterprise_user_entity_1.EnterpriseUserEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(enterprise_entity_1.EnterpriseEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(enterprise_teacher_entity_1.EnterpriseTeacherEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        enterprise_account_service_1.EnterpriseAccountService])
], EnterpriseUserService);
