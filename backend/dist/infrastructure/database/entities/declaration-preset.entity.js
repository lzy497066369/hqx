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
exports.DeclarationPresetEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let DeclarationPresetEntity = class DeclarationPresetEntity extends base_entity_1.BaseEntityModel {
};
exports.DeclarationPresetEntity = DeclarationPresetEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'preset_type', type: 'varchar', length: 32 }),
    __metadata("design:type", String)
], DeclarationPresetEntity.prototype, "presetType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], DeclarationPresetEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'v1' }),
    __metadata("design:type", String)
], DeclarationPresetEntity.prototype, "version", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, default: 'draft' }),
    __metadata("design:type", String)
], DeclarationPresetEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], DeclarationPresetEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'payload_json', type: 'longtext' }),
    __metadata("design:type", String)
], DeclarationPresetEntity.prototype, "payloadJson", void 0);
exports.DeclarationPresetEntity = DeclarationPresetEntity = __decorate([
    (0, typeorm_1.Entity)('biz_declaration_preset'),
    (0, typeorm_1.Index)(['presetType', 'status']),
    (0, typeorm_1.Index)(['presetType', 'name', 'version'], { unique: true })
], DeclarationPresetEntity);
