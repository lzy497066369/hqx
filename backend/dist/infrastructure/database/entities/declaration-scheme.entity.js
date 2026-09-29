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
exports.DeclarationSchemeEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let DeclarationSchemeEntity = class DeclarationSchemeEntity extends base_entity_1.BaseEntityModel {
};
exports.DeclarationSchemeEntity = DeclarationSchemeEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'project_id', type: 'bigint' }),
    __metadata("design:type", String)
], DeclarationSchemeEntity.prototype, "projectId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'region_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "regionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'scheme_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], DeclarationSchemeEntity.prototype, "schemeName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 32, default: 'v1' }),
    __metadata("design:type", String)
], DeclarationSchemeEntity.prototype, "version", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, default: 'draft' }),
    __metadata("design:type", String)
], DeclarationSchemeEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'effective_start_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "effectiveStartDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'effective_end_date', type: 'date', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "effectiveEndDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_preset_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "enterprisePresetId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_preset_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "enterprisePresetJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'qualification_preset_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "qualificationPresetId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'qualification_rules_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "qualificationRulesJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'material_preset_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "materialPresetId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'material_rules_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "materialRulesJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'score_preset_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "scorePresetId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'score_rules_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "scoreRulesJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'flow_preset_id', type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "flowPresetId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'flow_template_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "flowTemplateJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'capabilities_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], DeclarationSchemeEntity.prototype, "capabilitiesJson", void 0);
exports.DeclarationSchemeEntity = DeclarationSchemeEntity = __decorate([
    (0, typeorm_1.Entity)('biz_declaration_scheme'),
    (0, typeorm_1.Index)(['projectId', 'status']),
    (0, typeorm_1.Index)(['regionId', 'status'])
], DeclarationSchemeEntity);
