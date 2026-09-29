"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequirePortals = exports.REQUIRED_PORTALS_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.REQUIRED_PORTALS_KEY = 'required_portals';
const RequirePortals = (...portals) => (0, common_1.SetMetadata)(exports.REQUIRED_PORTALS_KEY, portals);
exports.RequirePortals = RequirePortals;
