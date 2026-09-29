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
var PolicyCollectScheduler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyCollectScheduler = void 0;
const common_1 = require("@nestjs/common");
const collect_service_1 = require("./collect.service");
let PolicyCollectScheduler = PolicyCollectScheduler_1 = class PolicyCollectScheduler {
    constructor(collectService) {
        this.collectService = collectService;
        this.logger = new common_1.Logger(PolicyCollectScheduler_1.name);
        this.timer = null;
        this.running = false;
    }
    onModuleInit() {
        if (process.env.POLICY_COLLECT_SCHEDULER_ENABLED === '0') {
            return;
        }
        this.timer = setInterval(() => {
            void this.tick();
        }, 60_000);
        void this.tick();
    }
    onModuleDestroy() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }
    async tick() {
        if (this.running) {
            return;
        }
        this.running = true;
        try {
            await this.collectService.runDueJobs();
        }
        catch (error) {
            this.logger.error('政策采集定时任务扫描失败', error);
        }
        finally {
            this.running = false;
        }
    }
};
exports.PolicyCollectScheduler = PolicyCollectScheduler;
exports.PolicyCollectScheduler = PolicyCollectScheduler = PolicyCollectScheduler_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [collect_service_1.PolicyCollectService])
], PolicyCollectScheduler);
