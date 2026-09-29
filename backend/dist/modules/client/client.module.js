"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientModule = void 0;
const common_1 = require("@nestjs/common");
const database_module_1 = require("../../infrastructure/database/database.module");
const ai_module_1 = require("../ai/ai.module");
const auth_module_1 = require("../auth/auth.module");
const profile_module_1 = require("../enterprise/profile/profile.module");
const client_controller_1 = require("./client.controller");
const declaration_reminder_scheduler_1 = require("./declaration-reminder.scheduler");
const client_service_1 = require("./client.service");
let ClientModule = class ClientModule {
};
exports.ClientModule = ClientModule;
exports.ClientModule = ClientModule = __decorate([
    (0, common_1.Module)({
        imports: [ai_module_1.AiModule, auth_module_1.AuthModule, database_module_1.DatabaseModule, profile_module_1.EnterpriseProfileModule],
        controllers: [client_controller_1.ClientController],
        exports: [client_service_1.ClientService],
        providers: [client_service_1.ClientService, declaration_reminder_scheduler_1.DeclarationReminderScheduler],
    })
], ClientModule);
