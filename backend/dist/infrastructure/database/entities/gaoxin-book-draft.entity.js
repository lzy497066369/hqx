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
exports.GaoxinBookDraftEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let GaoxinBookDraftEntity = class GaoxinBookDraftEntity extends base_entity_1.BaseEntityModel {
};
exports.GaoxinBookDraftEntity = GaoxinBookDraftEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'declaration_id', type: 'bigint' }),
    __metadata("design:type", String)
], GaoxinBookDraftEntity.prototype, "declarationId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], GaoxinBookDraftEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'project_id', type: 'bigint' }),
    __metadata("design:type", String)
], GaoxinBookDraftEntity.prototype, "projectId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'readonly_snapshot_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], GaoxinBookDraftEntity.prototype, "readonlySnapshotJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'supplemental_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], GaoxinBookDraftEntity.prototype, "supplementalJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'completion_rate', type: 'decimal', precision: 6, scale: 2, default: 0 }),
    __metadata("design:type", Object)
], GaoxinBookDraftEntity.prototype, "completionRate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'draft' }),
    __metadata("design:type", String)
], GaoxinBookDraftEntity.prototype, "status", void 0);
exports.GaoxinBookDraftEntity = GaoxinBookDraftEntity = __decorate([
    (0, typeorm_1.Entity)('biz_gaoxin_book_draft'),
    (0, typeorm_1.Index)(['declarationId'], { unique: true }),
    (0, typeorm_1.Index)(['enterpriseId', 'projectId'])
], GaoxinBookDraftEntity);
