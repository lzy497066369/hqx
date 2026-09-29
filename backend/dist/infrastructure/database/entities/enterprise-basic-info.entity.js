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
exports.EnterpriseBasicInfoEntity = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("./base.entity");
const enterprise_entity_1 = require("./enterprise.entity");
let EnterpriseBasicInfoEntity = class EnterpriseBasicInfoEntity extends base_entity_1.BaseEntityModel {
};
exports.EnterpriseBasicInfoEntity = EnterpriseBasicInfoEntity;
__decorate([
    (0, typeorm_1.Column)({ name: 'enterprise_id', type: 'bigint' }),
    __metadata("design:type", String)
], EnterpriseBasicInfoEntity.prototype, "enterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tyc_enterprise_id', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "tycEnterpriseId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], EnterpriseBasicInfoEntity.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "alias", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'history_names', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "historyNames", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reg_status', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "regStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'legal_person_name', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "legalPersonName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'legal_person_type', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "legalPersonType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'credit_code', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "creditCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reg_number', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "regNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'org_number', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "orgNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tax_number', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "taxNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reg_capital', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "regCapital", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'actual_capital', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "actualCapital", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'company_org_type', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "companyOrgType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'establish_time', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "establishTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'approved_time', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "approvedTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'from_time', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "fromTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'to_time', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "toTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reg_institute', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "regInstitute", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'reg_location', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "regLocation", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'business_scope', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "businessScope", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "industry", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'category_code_first', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "categoryCodeFirst", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'category_code_second', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "categoryCodeSecond", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'category_code_third', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "categoryCodeThird", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'category_code_fourth', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "categoryCodeFourth", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "province", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "district", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "base", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'phone_number', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "phoneNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'phone_list_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "phoneListJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'email_list_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "emailListJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'website_list_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "websiteListJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'staff_num_range', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "staffNumRange", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'social_staff_num', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "socialStaffNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'bond_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "bondName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'bond_num', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "bondNum", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'used_bond_name', type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "usedBondName", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'stock_type', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "stockType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "logo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tags_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "tagsJson", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_micro_ent', type: 'tinyint', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "isMicroEnt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'percentile_score', type: 'varchar', length: 32, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "percentileScore", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'brn_number', type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "brnNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'extra_json', type: 'longtext', nullable: true }),
    __metadata("design:type", Object)
], EnterpriseBasicInfoEntity.prototype, "extraJson", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => enterprise_entity_1.EnterpriseEntity, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'enterprise_id' }),
    __metadata("design:type", enterprise_entity_1.EnterpriseEntity)
], EnterpriseBasicInfoEntity.prototype, "enterprise", void 0);
exports.EnterpriseBasicInfoEntity = EnterpriseBasicInfoEntity = __decorate([
    (0, typeorm_1.Entity)('biz_enterprise_basic_info'),
    (0, typeorm_1.Index)(['enterpriseId'], { unique: true }),
    (0, typeorm_1.Index)(['creditCode']),
    (0, typeorm_1.Index)(['name']),
    (0, typeorm_1.Index)(['tycEnterpriseId'])
], EnterpriseBasicInfoEntity);
