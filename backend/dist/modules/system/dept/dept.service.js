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
exports.SystemDeptService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const dept_entity_1 = require("../../../infrastructure/database/entities/dept.entity");
const user_entity_1 = require("../../../infrastructure/database/entities/user.entity");
const date_util_1 = require("../../../common/utils/date.util");
const system_utils_1 = require("../shared/system.utils");
let SystemDeptService = class SystemDeptService {
    constructor(deptRepo, userRepo) {
        this.deptRepo = deptRepo;
        this.userRepo = userRepo;
    }
    async list() {
        const rows = await this.deptRepo.find({
            order: {
                sortNum: 'ASC',
                id: 'ASC',
            },
        });
        return (0, system_utils_1.buildTree)(rows.map((row) => this.toItem(row)), (left, right) => left.sortNum - right.sortNum || left.id.localeCompare(right.id));
    }
    async create(input) {
        const name = input.name?.trim();
        if (!name) {
            throw new common_1.BadRequestException('部门名称不能为空');
        }
        const parentId = await this.resolveParentId(input.parentId);
        const entity = this.deptRepo.create({
            name,
            parentId,
            remark: (0, system_utils_1.toNullableString)(input.remark),
            sortNum: (0, system_utils_1.toNumber)(input.sortNum, 0),
            status: (0, system_utils_1.toNumber)(input.status, 1),
        });
        return this.toItem(await this.deptRepo.save(entity));
    }
    async update(id, input) {
        const entity = await this.deptRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!entity) {
            throw new common_1.NotFoundException('部门不存在');
        }
        const previousName = entity.name;
        if (input.name !== undefined) {
            const name = input.name.trim();
            if (!name) {
                throw new common_1.BadRequestException('部门名称不能为空');
            }
            entity.name = name;
        }
        if (input.parentId !== undefined) {
            entity.parentId = await this.resolveParentId(input.parentId, entity);
        }
        if (input.remark !== undefined) {
            entity.remark = (0, system_utils_1.toNullableString)(input.remark);
        }
        if (input.sortNum !== undefined) {
            entity.sortNum = (0, system_utils_1.toNumber)(input.sortNum, entity.sortNum);
        }
        if (input.status !== undefined) {
            entity.status = (0, system_utils_1.toNumber)(input.status, entity.status);
        }
        const saved = await this.deptRepo.save(entity);
        if (saved.name !== previousName) {
            await this.userRepo.update({ deptId: saved.id }, { deptName: saved.name });
        }
        return this.toItem(saved);
    }
    async remove(id) {
        const entity = await this.deptRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!entity) {
            throw new common_1.NotFoundException('部门不存在');
        }
        const childCount = await this.deptRepo.count({
            where: { parentId: entity.id },
        });
        if (childCount > 0) {
            throw new common_1.BadRequestException('请先删除子部门');
        }
        const userCount = await this.userRepo.count({
            where: { deptId: entity.id },
        });
        if (userCount > 0) {
            throw new common_1.BadRequestException('请先移除该部门下的用户');
        }
        await this.deptRepo.delete({ id: entity.id });
    }
    async resolveParentId(parentId, current) {
        const normalizedParentId = (0, system_utils_1.toNullableString)(parentId);
        if (!normalizedParentId) {
            return null;
        }
        if (current && normalizedParentId === String(current.id)) {
            throw new common_1.BadRequestException('上级部门不能选择自己');
        }
        const parent = await this.deptRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(normalizedParentId) },
        });
        if (!parent) {
            throw new common_1.BadRequestException('上级部门不存在');
        }
        if (current) {
            await this.assertNotDescendantParent(String(current.id), normalizedParentId);
        }
        return normalizedParentId;
    }
    async assertNotDescendantParent(currentId, parentId) {
        const rows = await this.deptRepo.find({
            order: {
                id: 'ASC',
            },
        });
        const parentMap = new Map(rows.map((row) => [String(row.id), row.parentId ? String(row.parentId) : null]));
        let cursor = parentId;
        while (cursor) {
            if (cursor === currentId) {
                throw new common_1.BadRequestException('上级部门不能选择当前部门或其子部门');
            }
            cursor = parentMap.get(cursor) ?? null;
        }
    }
    toItem(row) {
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            id: String(row.id),
            name: row.name,
            parentId: row.parentId ? String(row.parentId) : null,
            remark: row.remark,
            sortNum: row.sortNum,
            status: row.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
};
exports.SystemDeptService = SystemDeptService;
exports.SystemDeptService = SystemDeptService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(dept_entity_1.DeptEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.UserEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], SystemDeptService);
