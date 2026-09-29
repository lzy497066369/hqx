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
exports.AiContextService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const region_policy_file_entity_1 = require("../../infrastructure/database/entities/region-policy-file.entity");
const system_utils_1 = require("../system/shared/system.utils");
let AiContextService = class AiContextService {
    constructor(policyFileRepo) {
        this.policyFileRepo = policyFileRepo;
    }
    async buildContext(bizType, bizId) {
        if (bizType === 'policy_file') {
            return this.buildPolicyFileContext(bizId);
        }
        throw new common_1.BadRequestException(`Unsupported AI bizType: ${bizType}`);
    }
    async buildPolicyFileContext(bizId) {
        const policyFile = await this.policyFileRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(bizId) },
        });
        if (!policyFile) {
            throw new common_1.NotFoundException('Policy file not found');
        }
        return {
            bizId: String(policyFile.id),
            bizType: 'policy_file',
            data: {
                applicationLevel: policyFile.applicationLevel,
                conditionText: policyFile.conditionText,
                content: policyFile.content,
                endDate: policyFile.endDate,
                materialText: policyFile.materialText,
                projectName: policyFile.projectName,
                regionName: policyFile.regionName,
                startDate: policyFile.startDate,
                subsidyAmountMax: policyFile.subsidyAmountMax,
                subsidyAmountMin: policyFile.subsidyAmountMin,
                subsidyText: policyFile.subsidyText,
                targetObjects: policyFile.targetObjects,
                title: policyFile.title,
            },
            title: policyFile.title,
        };
    }
};
exports.AiContextService = AiContextService;
exports.AiContextService = AiContextService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(region_policy_file_entity_1.RegionPolicyFileEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AiContextService);
