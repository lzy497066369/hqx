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
exports.EnterpriseOwnerService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../../common/utils/date.util");
const enterprise_entity_1 = require("../../../infrastructure/database/entities/enterprise.entity");
const enterprise_owner_entity_1 = require("../../../infrastructure/database/entities/enterprise-owner.entity");
const system_utils_1 = require("../../system/shared/system.utils");
const enterprise_account_service_1 = require("../shared/enterprise-account.service");
let EnterpriseOwnerService = class EnterpriseOwnerService {
    constructor(ownerRepo, enterpriseRepo, accountService) {
        this.ownerRepo = ownerRepo;
        this.enterpriseRepo = enterpriseRepo;
        this.accountService = accountService;
    }
    async list(query) {
        const rows = await this.ownerRepo.find({
            order: { id: 'DESC' },
            relations: {
                enterprise: true,
                user: true,
            },
        });
        let items = rows.map((row) => this.toItem(row));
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
    async detail(id) {
        return this.toItem(await this.requireOwner(id));
    }
    async create(input) {
        const enterprise = await this.requireEnterprise(input.enterpriseId);
        await this.ensureEnterpriseAvailable(enterprise.id);
        const user = await this.accountService.createAccount(input, 'enterprise_owner');
        const owner = await this.ownerRepo.save(this.ownerRepo.create({
            enterpriseId: enterprise.id,
            remark: input.remark ?? null,
            status: (0, system_utils_1.toNumber)(input.status, 1),
            userId: user.id,
        }));
        return this.detail(owner.id);
    }
    async update(id, input) {
        const owner = await this.requireOwner(id);
        if (input.enterpriseId !== undefined) {
            const enterprise = await this.requireEnterprise(input.enterpriseId);
            if (enterprise.id !== owner.enterpriseId) {
                await this.ensureEnterpriseAvailable(enterprise.id, owner.id);
                owner.enterpriseId = enterprise.id;
            }
        }
        if (input.status !== undefined) {
            owner.status = this.normalizeStatus(input.status, owner.status);
        }
        if (input.remark !== undefined) {
            owner.remark = input.remark ?? null;
        }
        await this.accountService.updateAccount(owner.user, input, 'enterprise_owner');
        await this.ownerRepo.save(owner);
        return this.detail(owner.id);
    }
    async resetPassword(id) {
        const owner = await this.requireOwner(id);
        await this.accountService.resetPassword(owner.user);
    }
    async remove(id) {
        const owner = await this.requireOwner(id);
        await this.ownerRepo.delete({ id: owner.id });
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
    async requireOwner(id) {
        const owner = await this.ownerRepo.findOne({
            relations: {
                enterprise: true,
                user: true,
            },
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!owner) {
            throw new common_1.NotFoundException('企业负责人不存在');
        }
        return owner;
    }
    async ensureEnterpriseAvailable(enterpriseId, excludeId) {
        const existing = await this.ownerRepo.findOne({ where: { enterpriseId } });
        if (existing && String(existing.id) !== String(excludeId ?? '')) {
            throw new common_1.BadRequestException('该企业已绑定负责人');
        }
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
    toItem(row) {
        const user = row.user;
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            email: user.email,
            enterpriseId: String(row.enterpriseId),
            enterpriseName: row.enterprise?.name ?? '-',
            id: String(row.id),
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
exports.EnterpriseOwnerService = EnterpriseOwnerService;
exports.EnterpriseOwnerService = EnterpriseOwnerService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(enterprise_owner_entity_1.EnterpriseOwnerEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(enterprise_entity_1.EnterpriseEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        enterprise_account_service_1.EnterpriseAccountService])
], EnterpriseOwnerService);
