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
exports.CreateAiChatTestDto = exports.AiChatMessageDto = exports.UpdateAiResultStatusDto = exports.CreateAiTaskDto = exports.AI_SCENES = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
exports.AI_SCENES = [
    'chat_test',
    'search_health_check',
    'policy_parse',
    'policy_collect_official_search',
    'policy_collect_search',
    'policy_file_draft_parse',
    'policy_project_generate',
    'enterprise_check',
    'project_match',
    'material_check',
    'review_assist',
    'gaoxin_score_explain',
];
class CreateAiTaskDto {
}
exports.CreateAiTaskDto = CreateAiTaskDto;
__decorate([
    (0, class_validator_1.IsIn)(exports.AI_SCENES),
    __metadata("design:type", String)
], CreateAiTaskDto.prototype, "scene", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAiTaskDto.prototype, "bizType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAiTaskDto.prototype, "bizId", void 0);
class UpdateAiResultStatusDto {
}
exports.UpdateAiResultStatusDto = UpdateAiResultStatusDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateAiResultStatusDto.prototype, "remark", void 0);
class AiChatMessageDto {
}
exports.AiChatMessageDto = AiChatMessageDto;
__decorate([
    (0, class_validator_1.IsIn)(['assistant', 'system', 'user']),
    __metadata("design:type", String)
], AiChatMessageDto.prototype, "role", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], AiChatMessageDto.prototype, "content", void 0);
class CreateAiChatTestDto {
}
exports.CreateAiChatTestDto = CreateAiChatTestDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAiChatTestDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AiChatMessageDto),
    __metadata("design:type", Array)
], CreateAiChatTestDto.prototype, "messages", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAiChatTestDto.prototype, "model", void 0);
