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
exports.AiResultService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ai_result_entity_1 = require("../../infrastructure/database/entities/ai-result.entity");
const system_utils_1 = require("../system/shared/system.utils");
let AiResultService = class AiResultService {
    constructor(resultRepo) {
        this.resultRepo = resultRepo;
    }
    async createResult(input) {
        const result = this.resultRepo.create({
            confidence: input.confidence ?? null,
            scene: input.scene,
            status: 'draft',
            structuredResult: JSON.stringify(input.structuredResult),
            summary: input.summary,
            taskId: input.taskId,
        });
        return this.resultRepo.save(result);
    }
    async updateStatus(id, status, userId) {
        const result = await this.resultRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!result) {
            throw new common_1.NotFoundException('AI result not found');
        }
        result.status = status;
        result.confirmedAt = new Date();
        result.confirmedBy = userId === undefined ? null : String(userId);
        return this.resultRepo.save(result);
    }
};
exports.AiResultService = AiResultService;
exports.AiResultService = AiResultService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ai_result_entity_1.AiResultEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AiResultService);
