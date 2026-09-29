"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnterpriseProfileModule = void 0;
const common_1 = require("@nestjs/common");
const auth_module_1 = require("../../auth/auth.module");
const database_module_1 = require("../../../infrastructure/database/database.module");
const enterprise_account_service_1 = require("../shared/enterprise-account.service");
const teacher_module_1 = require("../teacher/teacher.module");
const profile_controller_1 = require("./profile.controller");
const profile_service_1 = require("./profile.service");
let EnterpriseProfileModule = class EnterpriseProfileModule {
};
exports.EnterpriseProfileModule = EnterpriseProfileModule;
exports.EnterpriseProfileModule = EnterpriseProfileModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, database_module_1.DatabaseModule, teacher_module_1.EnterpriseTeacherModule],
        controllers: [profile_controller_1.EnterpriseProfileController],
        providers: [enterprise_account_service_1.EnterpriseAccountService, profile_service_1.EnterpriseProfileService],
        exports: [profile_service_1.EnterpriseProfileService],
    })
], EnterpriseProfileModule);
