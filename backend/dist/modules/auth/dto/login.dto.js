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
exports.LoginDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const auth_types_1 = require("../auth.types");
class LoginDto {
}
exports.LoginDto = LoginDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'admin' }),
    (0, class_validator_1.IsString)({ message: '账号格式不正确' }),
    (0, class_validator_1.MinLength)(2, { message: '账号长度不能少于 2 位' }),
    (0, class_validator_1.MaxLength)(64, { message: '账号长度不能超过 64 位' }),
    __metadata("design:type", String)
], LoginDto.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '123456' }),
    (0, class_validator_1.IsString)({ message: '密码格式不正确' }),
    (0, class_validator_1.MinLength)(4, { message: '密码长度不能少于 4 位' }),
    (0, class_validator_1.MaxLength)(128, { message: '密码长度不能超过 128 位' }),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: auth_types_1.AUTH_PORTALS, example: 'admin', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(auth_types_1.AUTH_PORTALS, { message: '登录入口不合法' }),
    __metadata("design:type", String)
], LoginDto.prototype, "portal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'kjqb', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: '系统编码格式不正确' }),
    (0, class_validator_1.Matches)(/^[a-z][a-z0-9_-]{1,63}$/, {
        message: '系统编码仅支持小写字母、数字、中划线和下划线',
    }),
    __metadata("design:type", String)
], LoginDto.prototype, "appCode", void 0);
