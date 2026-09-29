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
exports.EnterpriseWorkspaceDeclarationDraftDto = exports.EnterpriseWorkspaceAccountDto = exports.EnterpriseWorkspaceBatchDeleteDto = exports.EnterpriseWorkspaceCertificateDto = exports.EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto = exports.EnterpriseWorkspaceDocumentDto = exports.EnterpriseWorkspaceInvoiceDto = exports.EnterpriseWorkspaceContractDto = exports.EnterpriseWorkspaceTransformationDto = exports.EnterpriseWorkspaceProductServiceDto = exports.EnterpriseWorkspaceResearchProjectDto = exports.EnterpriseWorkspaceIntellectualPropertyDto = exports.EnterpriseWorkspaceEmployeeDto = exports.EnterpriseWorkspaceTaxAuditDto = exports.EnterpriseWorkspaceFinancialRecordDto = exports.EnterpriseWorkspaceContactDto = exports.EnterpriseWorkspaceDeclarationReviewDto = exports.EnterpriseWorkspaceBasicProfileDto = exports.EnterpriseWorkspaceShareholderDto = void 0;
const class_validator_1 = require("class-validator");
class EnterpriseWorkspaceShareholderDto {
}
exports.EnterpriseWorkspaceShareholderDto = EnterpriseWorkspaceShareholderDto;
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceShareholderDto.prototype, "citizenType", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceShareholderDto.prototype, "idCard", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceShareholderDto.prototype, "investMoney", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceShareholderDto.prototype, "name", void 0);
class EnterpriseWorkspaceBasicProfileDto {
}
exports.EnterpriseWorkspaceBasicProfileDto = EnterpriseWorkspaceBasicProfileDto;
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "companyIntro", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "companyName", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "contactEmail", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "contactFax", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "contactIdCard", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "contactMobile", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "contactName", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "contactPhone", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "isInvest", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "isIpo", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "legalPersonIdCard", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "legalPersonName", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "legalPersonPhone", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "listedCode", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "mainAreas", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "province", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "district", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "registerCapital", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "registerDate", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "registerType", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "taxId", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "technologyArea", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "vcAmount", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceBasicProfileDto.prototype, "zipCode", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], EnterpriseWorkspaceBasicProfileDto.prototype, "shareholders", void 0);
class EnterpriseWorkspaceDeclarationReviewDto {
}
exports.EnterpriseWorkspaceDeclarationReviewDto = EnterpriseWorkspaceDeclarationReviewDto;
__decorate([
    (0, class_validator_1.IsIn)(['approve', 'return']),
    __metadata("design:type", String)
], EnterpriseWorkspaceDeclarationReviewDto.prototype, "action", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], EnterpriseWorkspaceDeclarationReviewDto.prototype, "comment", void 0);
class EnterpriseWorkspaceContactDto {
}
exports.EnterpriseWorkspaceContactDto = EnterpriseWorkspaceContactDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContactDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EnterpriseWorkspaceContactDto.prototype, "isDefault", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], EnterpriseWorkspaceContactDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContactDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContactDto.prototype, "position", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContactDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContactDto.prototype, "roleName", void 0);
class EnterpriseWorkspaceFinancialRecordDto {
}
exports.EnterpriseWorkspaceFinancialRecordDto = EnterpriseWorkspaceFinancialRecordDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{4}$/),
    __metadata("design:type", String)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "year", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "totalRevenue", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "netProfit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "netAssets", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdExpense", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "highTechIncome", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "mainBusinessIncome", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "lrTotal", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "zxc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "fz", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "fzl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "xxsr", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdPersonnelCost", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdDirectInput", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdDepreciation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdIntangibleAmortization", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdDesignFee", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdEquipmentDebuggingFee", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdEntrustedDevelopment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    __metadata("design:type", Object)
], EnterpriseWorkspaceFinancialRecordDto.prototype, "rdOtherExpense", void 0);
class EnterpriseWorkspaceTaxAuditDto {
}
exports.EnterpriseWorkspaceTaxAuditDto = EnterpriseWorkspaceTaxAuditDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(3),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTaxAuditDto.prototype, "fileClass", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTaxAuditDto.prototype, "filePath", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTaxAuditDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTaxAuditDto.prototype, "taxCategory", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{4}$/),
    __metadata("design:type", String)
], EnterpriseWorkspaceTaxAuditDto.prototype, "year", void 0);
class EnterpriseWorkspaceEmployeeDto {
}
exports.EnterpriseWorkspaceEmployeeDto = EnterpriseWorkspaceEmployeeDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(366),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "annualWorkDays", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "department", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "entryDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "idCard", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EnterpriseWorkspaceEmployeeDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EnterpriseWorkspaceEmployeeDto.prototype, "isKjyf", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "position", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "rdProjects", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygXl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygZc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "educationFile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "laborContractFile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "socialSecurityFile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "titleFile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([1, 2, 3, 4]),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygLx", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygLxgg", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([1, 2, 3, 4]),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygNl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygQr", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([1, 2]),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygSex", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygWj", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygFiles", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], EnterpriseWorkspaceEmployeeDto.prototype, "ygName", void 0);
class EnterpriseWorkspaceIntellectualPropertyDto {
}
exports.EnterpriseWorkspaceIntellectualPropertyDto = EnterpriseWorkspaceIntellectualPropertyDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "advancedDegree", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "applyDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "authorizeDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "inventor", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(16),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "ipLevel", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "isCoreIp", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "obtainMethod", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "rightHolder", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "relatedPsIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "relatedRdIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "relatedTransformationIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "softWorkFile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "softWorkNum", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "softWorkStatus", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "softWorkName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "softWorkType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceIntellectualPropertyDto.prototype, "supportEffect", void 0);
class EnterpriseWorkspaceResearchProjectDto {
}
exports.EnterpriseWorkspaceResearchProjectDto = EnterpriseWorkspaceResearchProjectDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "fundSource", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "coreTechnology", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "endDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "fundAmount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "lxbgFile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "innovationPoints", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "initDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "kyProjectDes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "kyProjectLeader", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceResearchProjectDto.prototype, "kyProjectName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "kyProjectNum", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "kyProjectStatus", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "projectType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "rdBudget", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "rdExpenseTotal", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "rdOrganizationMethod", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceResearchProjectDto.prototype, "relatedIpIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceResearchProjectDto.prototype, "relatedPsIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceResearchProjectDto.prototype, "relatedTransformationIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceResearchProjectDto.prototype, "stageResult", void 0);
class EnterpriseWorkspaceProductServiceDto {
}
exports.EnterpriseWorkspaceProductServiceDto = EnterpriseWorkspaceProductServiceDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "competitiveAdvantage", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "highTechIncome", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "lastYearIncome", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "proofFiles", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "psCode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceProductServiceDto.prototype, "relatedContractIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceProductServiceDto.prototype, "relatedInvoiceIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "techField", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "techSource", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "techDescription", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(5000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "techIndex", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceProductServiceDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceProductServiceDto.prototype, "relatedIpIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceProductServiceDto.prototype, "relatedRdIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceProductServiceDto.prototype, "relatedTransformationIds", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceProductServiceDto.prototype, "psName", void 0);
class EnterpriseWorkspaceTransformationDto {
}
exports.EnterpriseWorkspaceTransformationDto = EnterpriseWorkspaceTransformationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTransformationDto.prototype, "applicationScene", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTransformationDto.prototype, "customerName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTransformationDto.prototype, "proofFiles", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceTransformationDto.prototype, "relatedContractIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceTransformationDto.prototype, "relatedInvoiceIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceTransformationDto.prototype, "relatedIpIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceTransformationDto.prototype, "relatedPsIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceTransformationDto.prototype, "relatedRdIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTransformationDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTransformationDto.prototype, "transformationIncome", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTransformationDto.prototype, "transformationMethod", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceTransformationDto.prototype, "transformationName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceTransformationDto.prototype, "transformationCode", void 0);
class EnterpriseWorkspaceContractDto {
}
exports.EnterpriseWorkspaceContractDto = EnterpriseWorkspaceContractDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "endDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "htDes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "htMoney", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceContractDto.prototype, "htName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "htNum", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "htPath", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([1, 2, 3]),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "htStatus", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "khName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "qdDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceContractDto.prototype, "startDate", void 0);
class EnterpriseWorkspaceInvoiceDto {
}
exports.EnterpriseWorkspaceInvoiceDto = EnterpriseWorkspaceInvoiceDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceInvoiceDto.prototype, "fpDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceInvoiceDto.prototype, "fpMoney", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], EnterpriseWorkspaceInvoiceDto.prototype, "fpNum", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceInvoiceDto.prototype, "fpPath", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)([1, 2, 3]),
    __metadata("design:type", Object)
], EnterpriseWorkspaceInvoiceDto.prototype, "fpStatus", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceInvoiceDto.prototype, "htId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceInvoiceDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceInvoiceDto.prototype, "zfDate", void 0);
class EnterpriseWorkspaceDocumentDto {
}
exports.EnterpriseWorkspaceDocumentDto = EnterpriseWorkspaceDocumentDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceDocumentDto.prototype, "fileClass", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceDocumentDto.prototype, "filePath", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceDocumentDto.prototype, "fileRemark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceDocumentDto.prototype, "fileStartDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceDocumentDto.prototype, "fileStatus", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceDocumentDto.prototype, "fileTitle", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceDocumentDto.prototype, "fileVersion", void 0);
class EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto {
}
exports.EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto = EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto.prototype, "keys", void 0);
class EnterpriseWorkspaceCertificateDto {
}
exports.EnterpriseWorkspaceCertificateDto = EnterpriseWorkspaceCertificateDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], EnterpriseWorkspaceCertificateDto.prototype, "qualificationCode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceCertificateDto.prototype, "validUntil", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceCertificateDto.prototype, "zsClass", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceCertificateDto.prototype, "zsName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], EnterpriseWorkspaceCertificateDto.prototype, "zsPath", void 0);
class EnterpriseWorkspaceBatchDeleteDto {
}
exports.EnterpriseWorkspaceBatchDeleteDto = EnterpriseWorkspaceBatchDeleteDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], EnterpriseWorkspaceBatchDeleteDto.prototype, "ids", void 0);
class EnterpriseWorkspaceAccountDto {
}
exports.EnterpriseWorkspaceAccountDto = EnterpriseWorkspaceAccountDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "bEmail", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "bPhone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "charge", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "endDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "gsbm", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceAccountDto.prototype, "ptName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "ptUrl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EnterpriseWorkspaceAccountDto.prototype, "zhNumber", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "zhPassword", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "zhStatus", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Object)
], EnterpriseWorkspaceAccountDto.prototype, "zhType", void 0);
class EnterpriseWorkspaceDeclarationDraftDto {
}
exports.EnterpriseWorkspaceDeclarationDraftDto = EnterpriseWorkspaceDeclarationDraftDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], EnterpriseWorkspaceDeclarationDraftDto.prototype, "projectId", void 0);
