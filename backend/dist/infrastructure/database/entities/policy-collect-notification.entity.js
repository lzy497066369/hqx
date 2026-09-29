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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyCollectNotificationEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let PolicyCollectNotificationEntity = class PolicyCollectNotificationEntity extends base_entity_1.BaseEntityModel {
};
exports.PolicyCollectNotificationEntity = PolicyCollectNotificationEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'job_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectNotificationEntity.prototype, "jobId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'run_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectNotificationEntity.prototype, "runId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'run_item_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectNotificationEntity.prototype, "runItemId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], PolicyCollectNotificationEntity.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], PolicyCollectNotificationEntity.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectNotificationEntity.prototype, "content", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'target_user_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectNotificationEntity.prototype, "targetUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'unread' }),
    __metadata("design:type", String)
], PolicyCollectNotificationEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'read_at', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], PolicyCollectNotificationEntity.prototype, "readAt", void 0);
exports.PolicyCollectNotificationEntity = PolicyCollectNotificationEntity = __decorate([
    (0, typeorm_1.Entity)('policy_collect_notifications'),
    (0, typeorm_1.Index)(['targetUserId']),
    (0, typeorm_1.Index)(['status']),
    (0, typeorm_1.Index)(['type'])
], PolicyCollectNotificationEntity);
