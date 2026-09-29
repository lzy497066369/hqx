"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isEnterpriseProfileIncomplete = isEnterpriseProfileIncomplete;
function isEnterpriseProfileIncomplete(profileStatus, completenessRate) {
    return profileStatus !== 'approved' || Number(completenessRate ?? 0) < 100;
}
