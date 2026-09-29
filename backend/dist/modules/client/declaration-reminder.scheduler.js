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
var DeclarationReminderScheduler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeclarationReminderScheduler = void 0;
const common_1 = require("@nestjs/common");
const client_service_1 = require("./client.service");
let DeclarationReminderScheduler = DeclarationReminderScheduler_1 = class DeclarationReminderScheduler {
    constructor(clientService) {
        this.clientService = clientService;
        this.logger = new common_1.Logger(DeclarationReminderScheduler_1.name);
        this.running = false;
        this.timer = null;
    }
    onModuleInit() {
        if (process.env.DECLARATION_REMINDER_SCHEDULER_ENABLED === '0') {
            return;
        }
        this.timer = setInterval(() => void this.tick(), 60_000);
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
            await this.clientService.sendDueDeclarationNodeReminders();
        }
        catch (error) {
            this.logger.error('申报节点提醒扫描失败', error);
        }
        finally {
            this.running = false;
        }
    }
};
exports.DeclarationReminderScheduler = DeclarationReminderScheduler;
exports.DeclarationReminderScheduler = DeclarationReminderScheduler = DeclarationReminderScheduler_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [client_service_1.ClientService])
], DeclarationReminderScheduler);
