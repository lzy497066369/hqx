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
exports.TianyanchaLogService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tianyancha_api_call_log_entity_1 = require("../../../infrastructure/database/entities/tianyancha-api-call-log.entity");
let TianyanchaLogService = class TianyanchaLogService {
    constructor(apiLogRepo) {
        this.apiLogRepo = apiLogRepo;
    }
    async createLog(input) {
        return this.apiLogRepo.save(this.apiLogRepo.create({
            apiCode: input.apiCode,
            apiName: input.apiName,
            apiUrl: input.apiUrl,
            companyName: input.companyName ?? null,
            createdBy: input.createdBy ?? null,
            creditCode: input.creditCode ?? null,
            durationMs: input.durationMs ?? null,
            enterpriseId: input.enterpriseId ?? null,
            errorMessage: input.errorMessage ?? null,
            httpMethod: input.httpMethod,
            httpStatus: input.httpStatus ?? null,
            requestBodyJson: input.requestBodyJson ?? null,
            requestHeadersMaskedJson: input.requestHeadersMaskedJson ?? null,
            requestKeyword: input.requestKeyword ?? null,
            requestParamsJson: input.requestParamsJson ?? null,
            responseHash: input.responseHash ?? null,
            responseJson: input.responseJson ?? null,
            responseStatus: input.responseStatus,
            tycCode: input.tycCode ?? null,
            tycEnterpriseId: input.tycEnterpriseId ?? null,
            tycMessage: input.tycMessage ?? null,
        }));
    }
    async bindEnterprise(logId, enterpriseId) {
        await this.apiLogRepo.update({ id: logId }, {
            enterpriseId,
        });
    }
};
exports.TianyanchaLogService = TianyanchaLogService;
exports.TianyanchaLogService = TianyanchaLogService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(tianyancha_api_call_log_entity_1.TianyanchaApiCallLogEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TianyanchaLogService);
