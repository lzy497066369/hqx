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
exports.AiTaskService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../common/utils/date.util");
const ai_audit_log_entity_1 = require("../../infrastructure/database/entities/ai-audit-log.entity");
const ai_result_entity_1 = require("../../infrastructure/database/entities/ai-result.entity");
const ai_task_entity_1 = require("../../infrastructure/database/entities/ai-task.entity");
const system_utils_1 = require("../system/shared/system.utils");
const ai_audit_log_service_1 = require("./ai-audit-log.service");
let AiTaskService = class AiTaskService {
    constructor(taskRepo, resultRepo, auditRepo, auditLogService) {
        this.taskRepo = taskRepo;
        this.resultRepo = resultRepo;
        this.auditRepo = auditRepo;
        this.auditLogService = auditLogService;
    }
    createTask(input) {
        return this.taskRepo.create({
            bizId: input.bizId,
            bizType: input.bizType,
            createdBy: input.createdBy === undefined ? null : String(input.createdBy),
            scene: input.scene,
            status: 'pending',
        });
    }
    async saveTask(task) {
        return this.taskRepo.save(task);
    }
    async getTaskOrThrow(id) {
        const task = await this.taskRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!task) {
            throw new common_1.NotFoundException('AI task not found');
        }
        return task;
    }
    async list(query) {
        const page = Math.max(Number(this.getQueryValue(query.page) ?? 1), 1);
        const pageSize = Math.max(Number(this.getQueryValue(query.pageSize) ?? 10), 1);
        const where = {};
        const scene = this.getQueryValue(query.scene);
        const bizType = this.getQueryValue(query.bizType);
        const bizId = this.getQueryValue(query.bizId);
        const status = this.getQueryValue(query.status);
        const createdBy = this.getQueryValue(query.createdBy);
        const taskId = this.getQueryValue(query.taskId) ?? this.getQueryValue(query.id);
        if (taskId) {
            where.id = (0, system_utils_1.toStringId)(taskId);
        }
        if (scene) {
            where.scene = scene;
        }
        if (bizType) {
            where.bizType = bizType;
        }
        if (bizId) {
            where.bizId = bizId;
        }
        if (status) {
            where.status = status;
        }
        if (createdBy) {
            where.createdBy = createdBy;
        }
        const [rows, total] = await this.taskRepo.findAndCount({
            order: { id: 'DESC' },
            skip: (page - 1) * pageSize,
            take: pageSize,
            where,
        });
        return {
            items: await Promise.all(rows.map((row) => this.toItem(row))),
            total,
        };
    }
    async getStatsSummary() {
        const [tasks, audits] = await Promise.all([
            this.taskRepo.find(),
            this.auditRepo.find(),
        ]);
        const tokenByTask = new Map();
        const durationByTask = new Map();
        const durationValues = [];
        audits.forEach((audit) => {
            tokenByTask.set(String(audit.taskId), (tokenByTask.get(String(audit.taskId)) ?? 0) +
                this.resolveTotalTokens(audit.tokenUsage));
            if (typeof audit.durationMs === 'number') {
                durationValues.push(audit.durationMs);
                const taskDurations = durationByTask.get(String(audit.taskId)) ?? [];
                taskDurations.push(audit.durationMs);
                durationByTask.set(String(audit.taskId), taskDurations);
            }
        });
        const sceneMap = new Map();
        tasks.forEach((task) => {
            const sceneItem = sceneMap.get(task.scene) ??
                {
                    failedCount: 0,
                    requestCount: 0,
                    scene: task.scene,
                    successCount: 0,
                    totalTokens: 0,
                };
            sceneItem.requestCount += 1;
            sceneItem.totalTokens += tokenByTask.get(String(task.id)) ?? 0;
            if (task.status === 'success') {
                sceneItem.successCount += 1;
            }
            if (task.status === 'failed') {
                sceneItem.failedCount += 1;
            }
            sceneMap.set(task.scene, sceneItem);
        });
        const successCount = tasks.filter((task) => task.status === 'success').length;
        const failedCount = tasks.filter((task) => task.status === 'failed').length;
        const totalTokens = [...tokenByTask.values()].reduce((total, value) => total + value, 0);
        return {
            avgDurationMs: durationValues.length === 0
                ? 0
                : Math.round(durationValues.reduce((total, value) => total + value, 0) /
                    durationValues.length),
            dailyStats: this.buildDailyStats(tasks, tokenByTask, durationByTask),
            failedCount,
            requestCount: tasks.length,
            sceneStats: [...sceneMap.values()].sort((left, right) => right.requestCount - left.requestCount),
            successCount,
            totalTokens,
        };
    }
    async toItem(task, includeAuditLogs = false) {
        const result = task.resultId
            ? await this.resultRepo.findOne({ where: { id: task.resultId } })
            : null;
        const item = {
            bizId: task.bizId,
            bizType: task.bizType,
            createTime: (0, date_util_1.formatDateTimeInBjt)(task.createdAt),
            errorMessage: task.errorMessage,
            finishedAt: task.finishedAt ? (0, date_util_1.formatDateTimeInBjt)(task.finishedAt) : null,
            id: String(task.id),
            inputSnapshot: this.parseJson(task.inputSnapshot),
            result: result ? this.toResultItem(result) : null,
            resultId: task.resultId ? String(task.resultId) : null,
            scene: task.scene,
            status: task.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(task.updatedAt),
        };
        if (includeAuditLogs) {
            item.auditLogs = await this.auditLogService.findByTaskId(String(task.id));
        }
        return item;
    }
    toResultItem(result) {
        return {
            confidence: result.confidence,
            confirmedAt: result.confirmedAt
                ? (0, date_util_1.formatDateTimeInBjt)(result.confirmedAt)
                : null,
            confirmedBy: result.confirmedBy,
            id: String(result.id),
            scene: result.scene,
            status: result.status,
            structuredResult: this.parseJson(result.structuredResult),
            summary: result.summary,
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
            return value;
        }
    }
    getQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    resolveTotalTokens(tokenUsage) {
        const parsed = this.parseJson(tokenUsage);
        if (!parsed || typeof parsed !== 'object') {
            return 0;
        }
        const usage = parsed;
        const value = usage.total_tokens ?? usage.totalTokens;
        return typeof value === 'number' && Number.isFinite(value) ? value : 0;
    }
    buildDailyStats(tasks, tokenByTask, durationByTask) {
        const days = Array.from({ length: 14 }).map((_, index) => {
            const date = new Date();
            date.setDate(date.getDate() + index - 13);
            return (0, date_util_1.formatDateTimeInBjt)(date).slice(0, 10);
        });
        const dailyMap = new Map(days.map((label) => [
            label,
            {
                avgDurationMs: 0,
                durationValues: [],
                failedCount: 0,
                label,
                requestCount: 0,
                successCount: 0,
                totalTokens: 0,
            },
        ]));
        tasks.forEach((task) => {
            const label = (0, date_util_1.formatDateTimeInBjt)(task.createdAt).slice(0, 10);
            const item = dailyMap.get(label);
            if (!item) {
                return;
            }
            item.requestCount += 1;
            item.totalTokens += tokenByTask.get(String(task.id)) ?? 0;
            if (task.status === 'success') {
                item.successCount += 1;
            }
            if (task.status === 'failed') {
                item.failedCount += 1;
            }
            item.durationValues.push(...(durationByTask.get(String(task.id)) ?? []));
        });
        return [...dailyMap.values()].map(({ durationValues, ...item }) => ({
            ...item,
            avgDurationMs: durationValues.length === 0
                ? 0
                : Math.round(durationValues.reduce((total, value) => total + value, 0) /
                    durationValues.length),
        }));
    }
};
exports.AiTaskService = AiTaskService;
exports.AiTaskService = AiTaskService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ai_task_entity_1.AiTaskEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(ai_result_entity_1.AiResultEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(ai_audit_log_entity_1.AiAuditLogEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        ai_audit_log_service_1.AiAuditLogService])
], AiTaskService);
