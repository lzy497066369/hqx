"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnterpriseModule = void 0;
const common_1 = require("@nestjs/common");
const client_module_1 = require("./client/client.module");
const import_module_1 = require("./import/import.module");
const owner_module_1 = require("./owner/owner.module");
const profile_module_1 = require("./profile/profile.module");
const teacher_module_1 = require("./teacher/teacher.module");
const user_module_1 = require("./user/user.module");
const workspace_module_1 = require("./workspace/workspace.module");
let EnterpriseModule = class EnterpriseModule {
};
exports.EnterpriseModule = EnterpriseModule;
exports.EnterpriseModule = EnterpriseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            profile_module_1.EnterpriseProfileModule,
            import_module_1.EnterpriseImportModule,
            owner_module_1.EnterpriseOwnerModule,
            user_module_1.EnterpriseUserModule,
            teacher_module_1.EnterpriseTeacherModule,
            client_module_1.EnterpriseClientModule,
            workspace_module_1.EnterpriseWorkspaceModule,
        ],
    })
], EnterpriseModule);
