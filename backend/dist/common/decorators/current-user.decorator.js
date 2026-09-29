"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentUserInfo = void 0;
const common_1 = require("@nestjs/common");
exports.CurrentUserInfo = (0, common_1.createParamDecorator)((_data, context) => {
    const request = context.switchToHttp().getRequest();
    return request.currentUser;
});
