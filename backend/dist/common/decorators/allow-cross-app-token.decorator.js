"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllowCrossAppToken = exports.ALLOW_CROSS_APP_TOKEN_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.ALLOW_CROSS_APP_TOKEN_KEY = 'allowCrossAppToken';
const AllowCrossAppToken = () => (0, common_1.SetMetadata)(exports.ALLOW_CROSS_APP_TOKEN_KEY, true);
exports.AllowCrossAppToken = AllowCrossAppToken;
