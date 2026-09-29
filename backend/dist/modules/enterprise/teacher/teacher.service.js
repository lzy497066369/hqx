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
exports.EnterpriseTeacherService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../../common/utils/date.util");
const enterprise_entity_1 = require("../../../infrastructure/database/entities/enterprise.entity");
const enterprise_teacher_entity_1 = require("../../../infrastructure/database/entities/enterprise-teacher.entity");
const user_entity_1 = require("../../../infrastructure/database/entities/user.entity");
const system_utils_1 = require("../../system/shared/system.utils");
const DEFAULT_TEACHER_USERNAME = 'admin';
const TEACHER_ROLE_CODE = 'project_teacher';
let EnterpriseTeacherService = class EnterpriseTeacherService {
    constructor(teacherRepo, enterpriseRepo, userRepo) {
        this.teacherRepo = teacherRepo;
        this.enterpriseRepo = enterpriseRepo;
        this.userRepo = userRepo;
    }
    async candidates() {
        const rows = await this.userRepo
            .createQueryBuilder('user')
            .leftJoin('user.userRoles', 'userRole')
            .leftJoin('userRole.role', 'role')
            .where('user.status = :status', { status: 1 })
            .andWhere('(role.code = :teacherRole OR user.username = :adminUsername)', {
            adminUsername: DEFAULT_TEACHER_USERNAME,
            teacherRole: TEACHER_ROLE_CODE,
        })
            .orderBy('user.id', 'ASC')
            .getMany();
        return rows.map((row) => ({
            id: String(row.id),
            name: row.realName,
            username: row.username,
        }));
    }
    async list(query) {
        const rows = await this.teacherRepo.find({
            order: { id: 'DESC' },
            relations: {
                enterprise: true,
                teacher: true,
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
        return this.toItem(await this.requireTeacherBinding(id));
    }
    async create(input) {
        const enterprise = await this.requireEnterprise(input.enterpriseId);
        await this.ensureEnterpriseAvailable(enterprise.id);
        const teacher = await this.requireTeacherUser(input.teacherUserId);
        const binding = await this.teacherRepo.save(this.teacherRepo.create({
            enterpriseId: enterprise.id,
            remark: input.remark ?? null,
            status: this.normalizeStatus(input.status, 1),
            teacherUserId: teacher.id,
        }));
        return this.detail(binding.id);
    }
    async update(id, input) {
        const binding = await this.requireTeacherBinding(id);
        if (input.enterpriseId !== undefined) {
            const enterprise = await this.requireEnterprise(input.enterpriseId);
            if (enterprise.id !== binding.enterpriseId) {
                await this.ensureEnterpriseAvailable(enterprise.id, binding.id);
                binding.enterpriseId = enterprise.id;
            }
        }
        if (input.teacherUserId !== undefined) {
            const teacher = await this.requireTeacherUser(input.teacherUserId);
            binding.teacherUserId = teacher.id;
        }
        if (input.status !== undefined) {
            binding.status = this.normalizeStatus(input.status, binding.status);
        }
        if (input.remark !== undefined) {
            binding.remark = input.remark ?? null;
        }
        await this.teacherRepo.save(binding);
        return this.detail(binding.id);
    }
    async remove(id) {
        const binding = await this.requireTeacherBinding(id);
        await this.teacherRepo.delete({ id: binding.id });
    }
    async ensureDefaultTeacherForEnterprise(enterpriseId, creator) {
        const existing = await this.teacherRepo.findOne({ where: { enterpriseId } });
        if (existing) {
            return;
        }
        const teacherUserId = creator
            ? (0, system_utils_1.toStringId)(creator.id)
            : await this.getDefaultTeacherUserId();
        await this.teacherRepo.save(this.teacherRepo.create({
            enterpriseId,
            remark: creator
                ? '创建企业的用户自动绑定为项目老师'
                : '默认绑定系统管理员账号',
            status: 1,
            teacherUserId,
        }));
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
    async requireTeacherBinding(id) {
        const binding = await this.teacherRepo.findOne({
            relations: {
                enterprise: true,
                teacher: true,
            },
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!binding) {
            throw new common_1.NotFoundException('项目老师绑定不存在');
        }
        return binding;
    }
    async requireTeacherUser(id) {
        if (!id) {
            throw new common_1.BadRequestException('项目老师不能为空');
        }
        const user = await this.userRepo.findOne({
            relations: {
                userRoles: {
                    role: true,
                },
            },
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!user || user.status !== 1) {
            throw new common_1.BadRequestException('项目老师账号不存在或已停用');
        }
        const canBind = this.canBindAsTeacher(user);
        if (!canBind) {
            throw new common_1.BadRequestException('请选择项目老师角色账号');
        }
        return user;
    }
    async ensureEnterpriseAvailable(enterpriseId, excludeId) {
        const existing = await this.teacherRepo.findOne({ where: { enterpriseId } });
        if (existing && String(existing.id) !== String(excludeId ?? '')) {
            throw new common_1.BadRequestException('该企业已绑定项目老师');
        }
    }
    async getDefaultTeacherUserId() {
        const admin = await this.userRepo.findOne({
            where: {
                status: 1,
                username: DEFAULT_TEACHER_USERNAME,
            },
        });
        if (!admin) {
            throw new common_1.BadRequestException('未找到启用的系统管理员账号');
        }
        return admin.id;
    }
    canBindAsTeacher(user) {
        if (user.username === DEFAULT_TEACHER_USERNAME) {
            return true;
        }
        return (user.userRoles?.some((item) => item.role?.code === TEACHER_ROLE_CODE) ??
            false);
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
        const teacher = row.teacher;
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            email: teacher.email,
            enterpriseId: String(row.enterpriseId),
            enterpriseName: row.enterprise?.name ?? '-',
            id: String(row.id),
            name: teacher.realName,
            phone: teacher.phone,
            remark: row.remark,
            status: row.status,
            teacherUserId: String(row.teacherUserId),
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
            username: teacher.username,
        };
    }
};
exports.EnterpriseTeacherService = EnterpriseTeacherService;
exports.EnterpriseTeacherService = EnterpriseTeacherService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(enterprise_teacher_entity_1.EnterpriseTeacherEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(enterprise_entity_1.EnterpriseEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], EnterpriseTeacherService);
