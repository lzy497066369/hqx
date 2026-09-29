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
exports.ClientDeclarationFlowActionDto = exports.SaveClientGaoxinBookDraftDto = exports.ClientProjectMaterialCheckDto = exports.CreateClientProductServiceGenerationDto = exports.CreateClientResearchAutoMatchDto = exports.CreateClientResearchGenerationDto = exports.CreateClientTransformationGenerationDto = exports.CreateClientIpRecognitionTaskDto = exports.AdoptClientGaoxinDocumentPackageDto = exports.ApproveClientAiDraftsDto = exports.UpdateClientAiDraftDto = exports.SaveClientEnterpriseRecordDto = exports.SaveClientEnterpriseBasicProfileDto = exports.SaveClientEnterpriseShareholderDto = exports.SaveClientEnterpriseContactDto = exports.UpdateClientEnterpriseProfileDto = exports.BindCompanyDto = exports.SwitchCurrentCompanyDto = exports.UpdateClientMeDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateClientMeDto {
}
exports.UpdateClientMeDto = UpdateClientMeDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], UpdateClientMeDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], UpdateClientMeDto.prototype, "realName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], UpdateClientMeDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], UpdateClientMeDto.prototype, "mobile", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], UpdateClientMeDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientMeDto.prototype, "position", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientMeDto.prototype, "roleInCompany", void 0);
class SwitchCurrentCompanyDto {
}
exports.SwitchCurrentCompanyDto = SwitchCurrentCompanyDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], SwitchCurrentCompanyDto.prototype, "companyId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], SwitchCurrentCompanyDto.prototype, "enterpriseId", void 0);
class BindCompanyDto {
}
exports.BindCompanyDto = BindCompanyDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], BindCompanyDto.prototype, "creditCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], BindCompanyDto.prototype, "enterpriseName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], BindCompanyDto.prototype, "contactName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], BindCompanyDto.prototype, "contactPhone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], BindCompanyDto.prototype, "contactEmail", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], BindCompanyDto.prototype, "remark", void 0);
class UpdateClientEnterpriseProfileDto {
}
exports.UpdateClientEnterpriseProfileDto = UpdateClientEnterpriseProfileDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "shortName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "creditCode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "legalPerson", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "contactName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "contactPhone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "contactEmail", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "industry", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "enterpriseType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "province", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "district", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], UpdateClientEnterpriseProfileDto.prototype, "remark", void 0);
class SaveClientEnterpriseContactDto {
}
exports.SaveClientEnterpriseContactDto = SaveClientEnterpriseContactDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], SaveClientEnterpriseContactDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", Object)
], SaveClientEnterpriseContactDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], SaveClientEnterpriseContactDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], SaveClientEnterpriseContactDto.prototype, "position", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], SaveClientEnterpriseContactDto.prototype, "roleName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SaveClientEnterpriseContactDto.prototype, "isDefault", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], SaveClientEnterpriseContactDto.prototype, "remark", void 0);
class SaveClientEnterpriseShareholderDto {
}
exports.SaveClientEnterpriseShareholderDto = SaveClientEnterpriseShareholderDto;
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseShareholderDto.prototype, "citizen_type", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], SaveClientEnterpriseShareholderDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseShareholderDto.prototype, "idcard", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseShareholderDto.prototype, "invest_money", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseShareholderDto.prototype, "xname", void 0);
class SaveClientEnterpriseBasicProfileDto {
}
exports.SaveClientEnterpriseBasicProfileDto = SaveClientEnterpriseBasicProfileDto;
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "company_address", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "company_name", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "companyIntro", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "contacts_email", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "contacts_fax", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "contacts_idcard", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "contacts_mobile", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "contacts_name", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "contacts_phone", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "is_invest", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "is_ipo", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "js_areas", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "le_person_idcard", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "le_person_name", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "le_person_phone", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "listedCode", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "main_areas", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "register_capital", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "register_date", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "register_type", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], SaveClientEnterpriseBasicProfileDto.prototype, "shareholders", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "tax_id", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "vcAmount", void 0);
__decorate([
    (0, class_validator_1.Allow)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseBasicProfileDto.prototype, "zip_code", void 0);
class SaveClientEnterpriseRecordDto {
}
exports.SaveClientEnterpriseRecordDto = SaveClientEnterpriseRecordDto;
__decorate([
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], SaveClientEnterpriseRecordDto.prototype, "data", void 0);
class UpdateClientAiDraftDto {
}
exports.UpdateClientAiDraftDto = UpdateClientAiDraftDto;
__decorate([
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], UpdateClientAiDraftDto.prototype, "data", void 0);
class ApproveClientAiDraftsDto {
}
exports.ApproveClientAiDraftsDto = ApproveClientAiDraftsDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], ApproveClientAiDraftsDto.prototype, "ids", void 0);
class AdoptClientGaoxinDocumentPackageDto {
}
exports.AdoptClientGaoxinDocumentPackageDto = AdoptClientGaoxinDocumentPackageDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], AdoptClientGaoxinDocumentPackageDto.prototype, "keys", void 0);
class CreateClientIpRecognitionTaskDto {
}
exports.CreateClientIpRecognitionTaskDto = CreateClientIpRecognitionTaskDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateClientIpRecognitionTaskDto.prototype, "ids", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateClientIpRecognitionTaskDto.prototype, "materialIds", void 0);
class CreateClientTransformationGenerationDto {
}
exports.CreateClientTransformationGenerationDto = CreateClientTransformationGenerationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['auto', 'mixed', 'product', 'service']),
    __metadata("design:type", String)
], CreateClientTransformationGenerationDto.prototype, "businessMode", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateClientTransformationGenerationDto.prototype, "includeExisting", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateClientTransformationGenerationDto.prototype, "ipIds", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(30),
    __metadata("design:type", Number)
], CreateClientTransformationGenerationDto.prototype, "targetCount", void 0);
class CreateClientResearchGenerationDto {
}
exports.CreateClientResearchGenerationDto = CreateClientResearchGenerationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], CreateClientResearchGenerationDto.prototype, "endDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], CreateClientResearchGenerationDto.prototype, "initDate", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateClientResearchGenerationDto.prototype, "ipIds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", Object)
], CreateClientResearchGenerationDto.prototype, "leader", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], CreateClientResearchGenerationDto.prototype, "rdBudget", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], CreateClientResearchGenerationDto.prototype, "remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], CreateClientResearchGenerationDto.prototype, "technicalField", void 0);
class CreateClientResearchAutoMatchDto {
}
exports.CreateClientResearchAutoMatchDto = CreateClientResearchAutoMatchDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateClientResearchAutoMatchDto.prototype, "ipIds", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(6),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], CreateClientResearchAutoMatchDto.prototype, "targetCount", void 0);
class CreateClientProductServiceGenerationDto {
}
exports.CreateClientProductServiceGenerationDto = CreateClientProductServiceGenerationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['auto', 'mixed', 'product', 'service']),
    __metadata("design:type", String)
], CreateClientProductServiceGenerationDto.prototype, "businessMode", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateClientProductServiceGenerationDto.prototype, "includeExisting", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CreateClientProductServiceGenerationDto.prototype, "rdIds", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], CreateClientProductServiceGenerationDto.prototype, "targetCount", void 0);
class ClientProjectMaterialCheckDto {
}
exports.ClientProjectMaterialCheckDto = ClientProjectMaterialCheckDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], ClientProjectMaterialCheckDto.prototype, "declarationId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], ClientProjectMaterialCheckDto.prototype, "regionId", void 0);
class SaveClientGaoxinBookDraftDto {
}
exports.SaveClientGaoxinBookDraftDto = SaveClientGaoxinBookDraftDto;
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], SaveClientGaoxinBookDraftDto.prototype, "supplemental", void 0);
class ClientDeclarationFlowActionDto {
}
exports.ClientDeclarationFlowActionDto = ClientDeclarationFlowActionDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], ClientDeclarationFlowActionDto.prototype, "action", void 0);
