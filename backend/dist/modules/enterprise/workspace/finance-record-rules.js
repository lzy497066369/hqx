"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeFinanceYear = normalizeFinanceYear;
exports.normalizeFinanceAmountUnit = normalizeFinanceAmountUnit;
exports.normalizeFinanceAmount = normalizeFinanceAmount;
exports.normalizeFinanceFileClass = normalizeFinanceFileClass;
exports.normalizeFinanceTaxCategory = normalizeFinanceTaxCategory;
const common_1 = require("@nestjs/common");
function normalizeFinanceYear(value) {
    const year = String(value ?? '').trim();
    if (!/^\d{4}$/u.test(year)) {
        throw new common_1.BadRequestException('年度必须为 4 位年份，例如 2024');
    }
    return year;
}
function normalizeFinanceAmountUnit(value) {
    const text = String(value ?? '').trim().toLowerCase();
    if (!text || text === 'unknown') {
        return null;
    }
    if (text === 'yuan' || text === '元') {
        return 'yuan';
    }
    if (text === 'thousand_yuan' || text === '千元') {
        return 'thousand_yuan';
    }
    if (text === 'ten_thousand_yuan' || text === '万元') {
        return 'ten_thousand_yuan';
    }
    return null;
}
function normalizeFinanceAmount(value, sourceUnit) {
    if (value === undefined || value === null || value === '') {
        return null;
    }
    const rawValue = String(value).trim().replace(/[\s,，]/gu, '');
    const multiplier = /千元$/u.test(rawValue)
        ? 0.1
        : /(?<!万)元$/u.test(rawValue)
            ? 0.0001
            : sourceUnit === 'yuan'
                ? 0.0001
                : sourceUnit === 'thousand_yuan'
                    ? 0.1
                    : 1;
    const text = rawValue.replace(/(?:万元|千元|元)$/u, '');
    if (!/^-?\d+(?:\.\d+)?$/u.test(text)) {
        throw new common_1.BadRequestException('财务金额必须为万元数字');
    }
    const amount = Number(text);
    if (!Number.isFinite(amount)) {
        throw new common_1.BadRequestException('财务金额必须为有效数字');
    }
    return Number((amount * multiplier).toFixed(2));
}
function normalizeFinanceFileClass(value) {
    if (value === null || value === undefined || value === '') {
        return null;
    }
    const fileClass = Number(value);
    if (!Number.isInteger(fileClass) || fileClass < 1 || fileClass > 3) {
        throw new common_1.BadRequestException('文件类型仅支持 1 至 3');
    }
    return fileClass;
}
function normalizeFinanceTaxCategory(value) {
    const category = typeof value === 'string' ? value.trim() : String(value ?? '').trim();
    return category || null;
}
