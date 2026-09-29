"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toStringId = toStringId;
exports.toNullableString = toNullableString;
exports.toNumber = toNumber;
exports.normalizeArray = normalizeArray;
exports.normalizePortalType = normalizePortalType;
exports.resolveManagedPortalType = resolveManagedPortalType;
exports.buildTree = buildTree;
const portal_type_1 = require("../../../common/types/portal-type");
function toStringId(value) {
    return String(value);
}
function toNullableString(value) {
    if (value === null || value === undefined || value === '') {
        return null;
    }
    return String(value);
}
function toNumber(value, fallback = 0) {
    if (value === null || value === undefined || value === '') {
        return fallback;
    }
    const num = Number(value);
    return Number.isFinite(num) ? num : fallback;
}
function normalizeArray(value) {
    if (Array.isArray(value)) {
        return value.map((item) => String(item)).filter(Boolean);
    }
    if (value === null || value === undefined || value === '') {
        return [];
    }
    return [String(value)];
}
function normalizePortalType(value, fallback = portal_type_1.DEFAULT_PORTAL_TYPE) {
    return portal_type_1.PORTAL_TYPES.includes(value)
        ? value
        : fallback;
}
function resolveManagedPortalType(value, currentPortal) {
    const portalType = normalizePortalType(value, currentPortal);
    return currentPortal === 'admin' ? portalType : currentPortal;
}
function buildTree(rows, sortBy) {
    const nodeMap = new Map();
    rows.forEach((row) => {
        nodeMap.set(String(row.id), {
            ...row,
            children: [],
        });
    });
    const roots = [];
    nodeMap.forEach((node) => {
        if (!node.parentId) {
            roots.push(node);
            return;
        }
        const parent = nodeMap.get(String(node.parentId));
        if (!parent) {
            roots.push(node);
            return;
        }
        parent.children = parent.children ?? [];
        parent.children.push(node);
    });
    const walk = (list) => list
        .slice()
        .sort(sortBy)
        .map((node) => {
        const children = Array.isArray(node.children) ? walk(node.children) : [];
        return {
            ...node,
            ...(children.length > 0 ? { children } : {}),
        };
    });
    return walk(roots);
}
