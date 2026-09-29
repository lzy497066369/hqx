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
exports.EnterprisePhotoRecordEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let EnterprisePhotoRecordEntity = class EnterprisePhotoRecordEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterprisePhotoRecordEntity = EnterprisePhotoRecordEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterprisePhotoRecordEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'photo_title', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePhotoRecordEntity.prototype, "photoTitle", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'photo_status', type: 'int', nullable: true }),
    __metadata("design:type", Object)
], EnterprisePhotoRecordEntity.prototype, "photoStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ps_date', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePhotoRecordEntity.prototype, "psDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'photo_des', type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePhotoRecordEntity.prototype, "photoDes", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'photo_files', type: 'varchar', length: 2000, nullable: true }),
    __metadata("design:type", Object)
], EnterprisePhotoRecordEntity.prototype, "photoFiles", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], EnterprisePhotoRecordEntity.prototype, "status", void 0);
exports.EnterprisePhotoRecordEntity = EnterprisePhotoRecordEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_photo_record'),
    (0, typeorm_1.Index)(['enterpriseId', 'status'])
], EnterprisePhotoRecordEntity);
