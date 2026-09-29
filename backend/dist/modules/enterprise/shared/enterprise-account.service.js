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
exports.EnterpriseAccountService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const role_entity_1 = require("../../../infrastructure/database/entities/role.entity");
const user_role_entity_1 = require("../../../infrastructure/database/entities/user-role.entity");
const user_entity_1 = require("../../../infrastructure/database/entities/user.entity");
const password_util_1 = require("../../../common/utils/password.util");
const system_utils_1 = require("../../system/shared/system.utils");
const ROLE_NAMES = {
    enterprise_owner: '企业负责人',
    enterprise_user: '企业用户',
};
let EnterpriseAccountService = class EnterpriseAccountService {
    constructor(userRepo, roleRepo, userRoleRepo) {
        this.userRepo = userRepo;
        this.roleRepo = roleRepo;
        this.userRoleRepo = userRoleRepo;
    }
    async createAccount(input, roleCode, repoOverrides) {
        const userRepo = repoOverrides?.userRepo ?? this.userRepo;
        const name = this.normalizeRequiredText(input.name, '账号姓名不能为空');
        const username = this.normalizeRequiredText(input.username, '账号不能为空');
        const phone = (0, system_utils_1.toNullableString)(input.phone);
        const email = (0, system_utils_1.toNullableString)(input.email);
        await this.ensureAccountAvailable({
            allowDuplicateEmail: input.allowDuplicateEmail,
            allowDuplicatePhone: input.allowDuplicatePhone,
            email,
            phone,
            username,
        }, repoOverrides);
        const user = await userRepo.save(userRepo.create({
            email,
            homePath: '/home',
            password: await (0, password_util_1.hashPassword)(input.password?.trim() || '123456'),
            phone,
            portalType: 'client',
            realName: name,
            remark: (0, system_utils_1.toNullableString)(input.remark),
            status: this.normalizeStatus(input.status, 1),
            username,
        }));
        await this.ensureRole(user.id, roleCode, repoOverrides);
        return user;
    }
    async updateAccount(user, input, roleCode) {
        if (input.name !== undefined) {
            user.realName = this.normalizeRequiredText(input.name, '账号姓名不能为空');
        }
        if (input.username !== undefined) {
            user.username = this.normalizeRequiredText(input.username, '账号不能为空');
        }
        if (input.phone !== undefined) {
            user.phone = (0, system_utils_1.toNullableString)(input.phone);
        }
        if (input.email !== undefined) {
            user.email = (0, system_utils_1.toNullableString)(input.email);
        }
        if (input.password?.trim()) {
            user.password = await (0, password_util_1.hashPassword)(input.password.trim());
        }
        if (input.remark !== undefined) {
            user.remark = (0, system_utils_1.toNullableString)(input.remark);
        }
        if (input.status !== undefined) {
            user.status = this.normalizeStatus(input.status, user.status);
        }
        await this.ensureAccountAvailable({
            allowDuplicateEmail: input.allowDuplicateEmail,
            allowDuplicatePhone: input.allowDuplicatePhone,
            email: user.email,
            excludeId: user.id,
            phone: user.phone,
            username: user.username,
        });
        const saved = await this.userRepo.save(user);
        await this.ensureRole(saved.id, roleCode);
        return saved;
    }
    async resetPassword(user, password = '123456') {
        user.password = await (0, password_util_1.hashPassword)(password);
        await this.userRepo.save(user);
    }
    async removeAccount(user) {
        await this.userRepo.delete({ id: user.id });
    }
    async ensureRole(userId, roleCode, repoOverrides) {
        const roleRepo = repoOverrides?.roleRepo ?? this.roleRepo;
        const userRoleRepo = repoOverrides?.userRoleRepo ?? this.userRoleRepo;
        let role = await roleRepo.findOne({
            where: {
                code: roleCode,
                portalType: 'client',
            },
        });
        if (!role) {
            role = await roleRepo.save(roleRepo.create({
                code: roleCode,
                name: ROLE_NAMES[roleCode] ?? roleCode,
                portalType: 'client',
                remark: null,
                status: 1,
            }));
        }
        const exists = await userRoleRepo.findOne({
            where: {
                roleId: role.id,
                userId: (0, system_utils_1.toStringId)(userId),
            },
        });
        if (exists) {
            return;
        }
        await userRoleRepo.save(userRoleRepo.create({
            roleId: role.id,
            userId: (0, system_utils_1.toStringId)(userId),
        }));
    }
    async ensureAccountAvailable(params, repoOverrides) {
        const userRepo = repoOverrides?.userRepo ?? this.userRepo;
        const excludeId = String(params.excludeId ?? '');
        const usernameUser = await userRepo.findOne({
            where: { username: params.username },
        });
        if (usernameUser && String(usernameUser.id) !== excludeId) {
            throw new common_1.BadRequestException('账号已存在');
        }
        if (params.phone && !params.allowDuplicatePhone) {
            const phoneUser = await userRepo.findOne({
                where: { phone: params.phone },
            });
            if (phoneUser && String(phoneUser.id) !== excludeId) {
                throw new common_1.BadRequestException('手机号已存在');
            }
        }
        if (params.email && !params.allowDuplicateEmail) {
            const emailUser = await userRepo.findOne({
                where: { email: params.email },
            });
            if (emailUser && String(emailUser.id) !== excludeId) {
                throw new common_1.BadRequestException('邮箱已存在');
            }
        }
    }
    normalizeRequiredText(value, message) {
        const normalized = value?.trim();
        if (!normalized) {
            throw new common_1.BadRequestException(message);
        }
        return normalized;
    }
    normalizeStatus(value, fallback) {
        const status = (0, system_utils_1.toNumber)(value, fallback);
        if (status !== 0 && status !== 1) {
            throw new common_1.BadRequestException('账号状态不合法');
        }
        return status;
    }
};
exports.EnterpriseAccountService = EnterpriseAccountService;
exports.EnterpriseAccountService = EnterpriseAccountService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(role_entity_1.RoleEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(user_role_entity_1.UserRoleEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], EnterpriseAccountService);
