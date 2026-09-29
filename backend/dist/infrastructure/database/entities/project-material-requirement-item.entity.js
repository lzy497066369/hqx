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
exports.ProjectMaterialRequirementItemEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
let ProjectMaterialRequirementItemEntity = class ProjectMaterialRequirementItemEntity extends base_entity_1.BaseEntityModel {
};
exports.ProjectMaterialRequirementItemEntity = ProjectMaterialRequirementItemEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'requirement_id', type: 'bigint' }),
    __metadata("design:type", String)
], ProjectMaterialRequirementItemEntity.prototype, "requirementId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'module_key', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], ProjectMaterialRequirementItemEntity.prototype, "moduleKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tab_key', type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], ProjectMaterialRequirementItemEntity.prototype, "tabKey", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'item_name', type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], ProjectMaterialRequirementItemEntity.prototype, "itemName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'requirement_desc', type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], ProjectMaterialRequirementItemEntity.prototype, "requirementDesc", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'required_count', type: 'int', default: 1 }),
    __metadata("design:type", Number)
], ProjectMaterialRequirementItemEntity.prototype, "requiredCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'required_years', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], ProjectMaterialRequirementItemEntity.prototype, "requiredYears", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'required_fields', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], ProjectMaterialRequirementItemEntity.prototype, "requiredFields", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'attachment_required', type: 'tinyint', default: 0 }),
    __metadata("design:type", Number)
], ProjectMaterialRequirementItemEntity.prototype, "attachmentRequired", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_required', type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], ProjectMaterialRequirementItemEntity.prototype, "isRequired", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'score_weight', type: 'decimal', precision: 8, scale: 2, default: 1 }),
    __metadata("design:type", Object)
], ProjectMaterialRequirementItemEntity.prototype, "scoreWeight", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'sort_order', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], ProjectMaterialRequirementItemEntity.prototype, "sortOrder", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'tinyint', default: 1 }),
    __metadata("design:type", Number)
], ProjectMaterialRequirementItemEntity.prototype, "enabled", void 0);
exports.ProjectMaterialRequirementItemEntity = ProjectMaterialRequirementItemEntity = __decorate([
    (0, typeorm_1.Entity)('biz_project_material_requirement_item'),
    (0, typeorm_1.Index)(['requirementId']),
    (0, typeorm_1.Index)(['moduleKey', 'tabKey']),
    (0, typeorm_1.Index)(['enabled'])
], ProjectMaterialRequirementItemEntity);
