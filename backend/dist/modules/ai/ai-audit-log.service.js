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
exports.AiAuditLogService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../common/utils/date.util");
const ai_audit_log_entity_1 = require("../../infrastructure/database/entities/ai-audit-log.entity");
let AiAuditLogService = class AiAuditLogService {
    constructor(auditRepo) {
        this.auditRepo = auditRepo;
    }
    async record(input) {
        await this.auditRepo.save(this.auditRepo.create({
            cost: null,
            durationMs: input.durationMs ?? null,
            errorMessage: input.errorMessage ?? null,
            model: input.model || process.env.AI_MODEL || 'mimo-v2.5-pro',
            prompt: input.prompt,
            provider: process.env.AI_PROVIDER || 'xiaomi-mimo',
            rawResponse: input.rawResponse,
            taskId: input.taskId,
            tokenUsage: input.tokenUsage ? JSON.stringify(input.tokenUsage) : null,
        }));
    }
    async list(query) {
        const page = Math.max(Number(this.getQueryValue(query.page) ?? 1), 1);
        const pageSize = Math.max(Number(this.getQueryValue(query.pageSize) ?? 10), 1);
        const where = {};
        const provider = this.getQueryValue(query.provider);
        const model = this.getQueryValue(query.model);
        const taskId = this.getQueryValue(query.taskId);
        if (provider) {
            where.provider = provider;
        }
        if (model) {
            where.model = model;
        }
        if (taskId) {
            where.taskId = taskId;
        }
        const [rows, total] = await this.auditRepo.findAndCount({
            order: { id: 'DESC' },
            skip: (page - 1) * pageSize,
            take: pageSize,
            where,
        });
        return {
            items: rows.map((row) => this.toItem(row)),
            total,
        };
    }
    async findByTaskId(taskId) {
        const rows = await this.auditRepo.find({
            order: { id: 'DESC' },
            where: { taskId },
        });
        return rows.map((row) => this.toItem(row));
    }
    toItem(row) {
        return {
            cost: row.cost,
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            durationMs: row.durationMs,
            errorMessage: row.errorMessage,
            id: String(row.id),
            model: row.model,
            prompt: row.prompt,
            provider: row.provider,
            rawResponse: row.rawResponse,
            taskId: String(row.taskId),
            tokenUsage: this.parseJson(row.tokenUsage),
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
    getQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    parseJson(value) {
        if (!value) {
            return null;
        }
        try {
            return JSON.parse(value);
        }
        catch {
            return value;
        }
    }
};
exports.AiAuditLogService = AiAuditLogService;
exports.AiAuditLogService = AiAuditLogService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ai_audit_log_entity_1.AiAuditLogEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AiAuditLogService);
