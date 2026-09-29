"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const node_path_1 = require("node:path");
const app_config_module_1 = require("./config/app-config.module");
const redis_module_1 = require("./infrastructure/cache/redis.module");
const ai_module_1 = require("./modules/ai/ai.module");
const client_module_1 = require("./modules/client/client.module");
const crm_sync_module_1 = require("./modules/crm-sync/crm-sync.module");
const dashboard_module_1 = require("./modules/dashboard/dashboard.module");
const enterprise_module_1 = require("./modules/enterprise/enterprise.module");
const auth_module_1 = require("./modules/auth/auth.module");
const health_module_1 = require("./modules/health/health.module");
const menu_module_1 = require("./modules/menu/menu.module");
const file_module_1 = require("./modules/policy/file/file.module");
const collect_module_1 = require("./modules/policy/collect/collect.module");
const project_module_1 = require("./modules/policy/project/project.module");
const preset_module_1 = require("./modules/policy/preset/preset.module");
const region_module_1 = require("./modules/policy/region/region.module");
const dept_module_1 = require("./modules/system/dept/dept.module");
const menu_module_2 = require("./modules/system/menu/menu.module");
const operation_log_module_1 = require("./modules/system/operation-log/operation-log.module");
const role_module_1 = require("./modules/system/role/role.module");
const user_module_1 = require("./modules/system/user/user.module");
const upload_module_1 = require("./modules/upload/upload.module");
const user_module_2 = require("./modules/user/user.module");
const ENABLED_FLAGS = new Set(['1', 'on', 'true', 'yes']);
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                envFilePath: (0, node_path_1.join)(__dirname, '..', '.env'),
                isGlobal: true,
            }),
            app_config_module_1.AppConfigModule,
            redis_module_1.RedisModule,
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [app_config_module_1.AppConfigModule],
                useFactory: () => {
                    const synchronize = ENABLED_FLAGS.has(String(process.env.DB_SYNCHRONIZE ?? '')
                        .trim()
                        .toLowerCase());
                    return {
                        autoLoadEntities: true,
                        charset: 'utf8mb4',
                        database: process.env.DB_DATABASE,
                        entities: [__dirname + '/**/*.entity{.ts,.js}'],
                        host: process.env.DB_HOST,
                        logging: false,
                        synchronize,
                        timezone: '+08:00',
                        password: process.env.DB_PASSWORD,
                        port: Number(process.env.DB_PORT ?? 3306),
                        type: 'mysql',
                        username: process.env.DB_USERNAME,
                    };
                },
            }),
            health_module_1.HealthModule,
            auth_module_1.AuthModule,
            ai_module_1.AiModule,
            client_module_1.ClientModule,
            crm_sync_module_1.CrmSyncModule,
            dashboard_module_1.DashboardModule,
            enterprise_module_1.EnterpriseModule,
            upload_module_1.UploadModule,
            user_module_2.UserModule,
            menu_module_1.MenuModule,
            user_module_1.SystemUserModule,
            role_module_1.SystemRoleModule,
            menu_module_2.SystemMenuModule,
            dept_module_1.SystemDeptModule,
            operation_log_module_1.SystemOperationLogModule,
            collect_module_1.PolicyCollectModule,
            region_module_1.PolicyRegionModule,
            project_module_1.PolicyProjectModule,
            preset_module_1.DeclarationPresetModule,
            file_module_1.RegionPolicyFileModule,
        ],
    })
], AppModule);
