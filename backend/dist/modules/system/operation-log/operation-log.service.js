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
exports.SystemOperationLogService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const operation_log_entity_1 = require("../../../infrastructure/database/entities/operation-log.entity");
const date_util_1 = require("../../../common/utils/date.util");
let SystemOperationLogService = class SystemOperationLogService {
    constructor(operationLogRepo) {
        this.operationLogRepo = operationLogRepo;
    }
    async list(query, currentUser) {
        const parsed = this.parseQuery(query);
        const qb = this.operationLogRepo
            .createQueryBuilder('log')
            .orderBy('log.id', 'DESC');
        if (this.isProjectTeacherScoped(currentUser)) {
            qb.andWhere('log.user_id = :currentUserId', {
                currentUserId: String(currentUser.id),
            });
        }
        if (parsed.module) {
            qb.andWhere('LOWER(log.module) LIKE :module', {
                module: `%${parsed.module}%`,
            });
        }
        if (parsed.action) {
            qb.andWhere('LOWER(log.action) LIKE :action', {
                action: `%${parsed.action}%`,
            });
        }
        if (parsed.userName) {
            qb.andWhere(new typeorm_2.Brackets((subQb) => {
                subQb
                    .where('LOWER(log.user_name) LIKE :userName', {
                    userName: `%${parsed.userName}%`,
                })
                    .orWhere('LOWER(log.real_name) LIKE :userName', {
                    userName: `%${parsed.userName}%`,
                });
            }));
        }
        if (parsed.success !== undefined) {
            qb.andWhere('log.success = :success', { success: parsed.success });
        }
        if (parsed.startTime) {
            qb.andWhere('log.created_at >= :startTime', {
                startTime: parsed.startTime,
            });
        }
        if (parsed.endTime) {
            qb.andWhere('log.created_at <= :endTime', {
                endTime: parsed.endTime,
            });
        }
        const page = Math.max(Number(parsed.page ?? 1), 1);
        const pageSize = Math.max(Number(parsed.pageSize ?? 10), 1);
        const [rows, total] = await qb
            .skip((page - 1) * pageSize)
            .take(pageSize)
            .getManyAndCount();
        return {
            items: rows.map((row) => this.toItem(row)),
            total,
        };
    }
    isProjectTeacherScoped(user) {
        return Boolean(user &&
            user.portal === 'admin' &&
            user.roles.includes('project_teacher') &&
            !user.roles.includes('admin'));
    }
    toItem(row) {
        return {
            action: row.action,
            bizId: row.bizId,
            cost: row.cost,
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            errorMessage: row.errorMessage,
            id: String(row.id),
            ip: row.ip,
            method: row.method,
            module: row.module,
            paramsText: row.paramsText,
            realName: row.realName,
            requestPath: row.requestPath,
            resultText: row.resultText,
            success: row.success,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
            userId: row.userId,
            userName: row.userName,
        };
    }
    getQueryValue(value) {
        if (Array.isArray(value)) {
            return value[0];
        }
        return value;
    }
    parseQuery(query) {
        return {
            action: this.normalizeQueryText(this.getQueryValue(query.action)),
            endTime: this.getBoundaryTime(this.getQueryValue(query.endTime), true),
            module: this.normalizeQueryText(this.getQueryValue(query.module)),
            page: this.getQueryValue(query.page),
            pageSize: this.getQueryValue(query.pageSize),
            success: this.parseSuccess(this.getQueryValue(query.success)),
            startTime: this.getBoundaryTime(this.getQueryValue(query.startTime)),
            userName: this.normalizeQueryText(this.getQueryValue(query.userName)),
        };
    }
    parseSuccess(value) {
        if (value === undefined || value === null || value === '') {
            return undefined;
        }
        if (value === '1' || value.toLowerCase() === 'true') {
            return 1;
        }
        if (value === '0' || value.toLowerCase() === 'false') {
            return 0;
        }
        return undefined;
    }
    normalizeQueryText(value) {
        const text = value?.trim().toLowerCase();
        return text ? text : undefined;
    }
    getBoundaryTime(value, endOfDay = false) {
        if (!value) {
            return null;
        }
        return value.includes(' ')
            ? value
            : `${value} ${endOfDay ? '23:59:59' : '00:00:00'}`;
    }
};
exports.SystemOperationLogService = SystemOperationLogService;
exports.SystemOperationLogService = SystemOperationLogService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(operation_log_entity_1.OperationLogEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SystemOperationLogService);
