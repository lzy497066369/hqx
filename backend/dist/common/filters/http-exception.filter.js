"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
let HttpExceptionFilter = class HttpExceptionFilter {
    catch(exception, host) {
        const response = host.switchToHttp().getResponse();
        if (exception instanceof common_1.HttpException) {
            const status = exception.getStatus();
            const payload = exception.getResponse();
            const message = typeof payload === 'string'
                ? payload
                : Array.isArray(payload.message)
                    ? (payload.message ?? []).join(', ')
                    : (payload.message ?? exception.message);
            console.error('[HTTP_EXCEPTION]', {
                message,
                path: host.switchToHttp().getRequest()?.url,
                status,
            });
            response.status(status).json({
                code: status,
                data: null,
                message,
            });
            return;
        }
        console.error('[UNHANDLED_EXCEPTION]', exception);
        response.status(common_1.HttpStatus.INTERNAL_SERVER_ERROR).json({
            code: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            data: null,
            message: '服务器内部错误',
        });
    }
};
exports.HttpExceptionFilter = HttpExceptionFilter;
exports.HttpExceptionFilter = HttpExceptionFilter = __decorate([
    (0, common_1.Catch)()
], HttpExceptionFilter);
