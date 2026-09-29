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
var CrmSyncScheduler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrmSyncScheduler = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const crm_sync_service_1 = require("./crm-sync.service");
let CrmSyncScheduler = CrmSyncScheduler_1 = class CrmSyncScheduler {
    constructor(configService, crmSyncService) {
        this.configService = configService;
        this.crmSyncService = crmSyncService;
        this.logger = new common_1.Logger(CrmSyncScheduler_1.name);
        this.running = false;
        this.timer = null;
    }
    onModuleInit() {
        if (this.configService.get('CRM_SYNC_POLL_ENABLED') === '0') {
            return;
        }
        this.timer = setInterval(() => void this.tick(), this.pollIntervalMs());
        void this.tick();
    }
    onModuleDestroy() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }
    async tick() {
        if (this.running)
            return;
        this.running = true;
        try {
            const result = await this.crmSyncService.processPendingRecords({
                batchSize: this.positiveIntegerConfig('CRM_SYNC_BATCH_SIZE', 20),
                maxRetry: this.nonNegativeIntegerConfig('CRM_SYNC_MAX_RETRY', 3),
                processingTimeoutMs: this.positiveIntegerConfig('CRM_SYNC_PROCESSING_TIMEOUT_MS', 15 * 60 * 1000),
            });
            if (result.contracts.processed || result.executionOrders.processed) {
                this.logger.log(`CRM 数据库同步完成：合同 ${result.contracts.processed} 条，执行单 ${result.executionOrders.processed} 条`);
            }
        }
        catch (error) {
            this.logger.error('CRM 数据库同步轮询失败', error);
        }
        finally {
            this.running = false;
        }
    }
    pollIntervalMs() {
        return this.positiveIntegerConfig('CRM_SYNC_POLL_INTERVAL_MS', 30_000);
    }
    positiveIntegerConfig(key, fallback) {
        const value = Number(this.configService.get(key));
        return Number.isSafeInteger(value) && value > 0 ? value : fallback;
    }
    nonNegativeIntegerConfig(key, fallback) {
        const value = Number(this.configService.get(key));
        return Number.isSafeInteger(value) && value >= 0 ? value : fallback;
    }
};
exports.CrmSyncScheduler = CrmSyncScheduler;
exports.CrmSyncScheduler = CrmSyncScheduler = CrmSyncScheduler_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        crm_sync_service_1.CrmSyncService])
], CrmSyncScheduler);
