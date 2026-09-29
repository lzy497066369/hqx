"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ENTERPRISE_CERTIFICATE_TYPES = void 0;
exports.isEnterpriseCertificateType = isEnterpriseCertificateType;
exports.ENTERPRISE_CERTIFICATE_TYPES = {
    KEY_LITTLE_GIANT: '重点“小巨人”企业',
    NATIONAL_HIGH_TECH: '国家高新技术企业',
    NATIONAL_TECH_SME: '国家科技型中小企业',
    OTHER: '其他',
    PROVINCIAL_INNOVATIVE_SME: '省级创新型中小企业',
    PROVINCIAL_SPECIALIZED_SME: '省级专精特新中小企业',
    PROVINCIAL_TECH_SME: '省级科技型中小企业',
    SPECIALIZED_LITTLE_GIANT: '专精特新“小巨人”企业',
};
function isEnterpriseCertificateType(value) {
    return typeof value === 'string' && value in exports.ENTERPRISE_CERTIFICATE_TYPES;
}
