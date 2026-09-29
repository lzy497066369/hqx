"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegionPolicyFileModule = void 0;
const common_1 = require("@nestjs/common");
const ai_module_1 = require("../../ai/ai.module");
const auth_module_1 = require("../../auth/auth.module");
const database_module_1 = require("../../../infrastructure/database/database.module");
const file_controller_1 = require("./file.controller");
const file_service_1 = require("./file.service");
const region_access_service_1 = require("../shared/region-access.service");
let RegionPolicyFileModule = class RegionPolicyFileModule {
};
exports.RegionPolicyFileModule = RegionPolicyFileModule;
exports.RegionPolicyFileModule = RegionPolicyFileModule = __decorate([
    (0, common_1.Module)({
        imports: [ai_module_1.AiModule, auth_module_1.AuthModule, database_module_1.DatabaseModule],
        controllers: [file_controller_1.RegionPolicyFileController],
        providers: [file_service_1.RegionPolicyFileService, region_access_service_1.RegionAccessService],
        exports: [file_service_1.RegionPolicyFileService],
    })
], RegionPolicyFileModule);
