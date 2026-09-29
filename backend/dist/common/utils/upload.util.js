"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUploadRootAbsolutePath = getUploadRootAbsolutePath;
exports.ensureUploadRootDirectory = ensureUploadRootDirectory;
exports.createUploadFileName = createUploadFileName;
exports.normalizeUploadOriginalName = normalizeUploadOriginalName;
exports.normalizeUploadFileOriginalName = normalizeUploadFileOriginalName;
exports.resolveUploadArea = resolveUploadArea;
exports.resolveUploadAreaFromRequest = resolveUploadAreaFromRequest;
exports.buildUploadRelativeDirectory = buildUploadRelativeDirectory;
exports.ensureUploadAreaDirectory = ensureUploadAreaDirectory;
exports.normalizeStoredUploadPath = normalizeStoredUploadPath;
exports.resolveStoredUploadAbsolutePath = resolveStoredUploadAbsolutePath;
exports.buildUploadAccessPath = buildUploadAccessPath;
exports.buildUploadPublicUrl = buildUploadPublicUrl;
exports.isUploadExtensionAllowed = isUploadExtensionAllowed;
exports.getUploadAllowedExtensions = getUploadAllowedExtensions;
const common_1 = require("@nestjs/common");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const DEFAULT_UPLOAD_AREA_CODE = 'policy/file';
const HTTP_URL_PATTERN = /^https?:\/\//i;
const UPLOAD_ROOT_DIR = 'uploads';
const UPLOAD_URL_PREFIX = '/uploads/';
const DOCUMENT_EXTENSIONS = [
    '.doc',
    '.docx',
    '.pdf',
    '.ppt',
    '.pptx',
    '.rar',
    '.txt',
    '.xls',
    '.xlsx',
    '.zip',
    '.7z',
];
const IMAGE_EXTENSIONS = [
    '.bmp',
    '.gif',
    '.jpeg',
    '.jpg',
    '.png',
    '.svg',
    '.webp',
];
const UPLOAD_AREAS = {
    'enterprise/attachment': {
        allowedExtensions: [...DOCUMENT_EXTENSIONS, ...IMAGE_EXTENSIONS],
        code: 'enterprise/attachment',
        directory: 'enterprise/attachment',
        module: 'enterprise',
        scene: 'attachment',
    },
    'enterprise/license': {
        allowedExtensions: [...DOCUMENT_EXTENSIONS, ...IMAGE_EXTENSIONS],
        code: 'enterprise/license',
        directory: 'enterprise/license',
        module: 'enterprise',
        scene: 'license',
    },
    'policy/file': {
        allowedExtensions: [...DOCUMENT_EXTENSIONS, ...IMAGE_EXTENSIONS],
        code: 'policy/file',
        directory: 'policy/file',
        module: 'policy',
        scene: 'file',
    },
    'policy/template': {
        allowedExtensions: [...DOCUMENT_EXTENSIONS, ...IMAGE_EXTENSIONS],
        code: 'policy/template',
        directory: 'policy/template',
        module: 'policy',
        scene: 'template',
    },
    'system/import': {
        allowedExtensions: [...DOCUMENT_EXTENSIONS],
        code: 'system/import',
        directory: 'system/import',
        module: 'system',
        scene: 'import',
    },
    'user/avatar': {
        allowedExtensions: IMAGE_EXTENSIONS,
        code: 'user/avatar',
        directory: 'user/avatar',
        module: 'user',
        scene: 'avatar',
    },
};
function getDateSegments(date = new Date()) {
    return {
        month: String(date.getMonth() + 1).padStart(2, '0'),
        year: String(date.getFullYear()),
    };
}
function getRequestValue(value) {
    if (Array.isArray(value)) {
        return typeof value[0] === 'string' ? value[0] : undefined;
    }
    return typeof value === 'string' ? value : undefined;
}
function normalizeAreaPart(value) {
    const text = value?.trim().toLowerCase();
    return text ? text : undefined;
}
function getUploadRootAbsolutePath() {
    return (0, node_path_1.join)(process.cwd(), UPLOAD_ROOT_DIR);
}
function ensureUploadRootDirectory() {
    const uploadRoot = getUploadRootAbsolutePath();
    if (!(0, node_fs_1.existsSync)(uploadRoot)) {
        (0, node_fs_1.mkdirSync)(uploadRoot, { recursive: true });
    }
    return uploadRoot;
}
function createUploadFileName(originalName) {
    const extension = (0, node_path_1.extname)(originalName || '').toLowerCase();
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}${extension}`;
}
function normalizeUploadOriginalName(originalName) {
    if (!originalName || [...originalName].some((character) => character.codePointAt(0) > 0xff)) {
        return originalName;
    }
    const decoded = Buffer.from(originalName, 'latin1').toString('utf8');
    return decoded.includes('\uFFFD') || Buffer.from(decoded, 'utf8').toString('latin1') !== originalName
        ? originalName
        : decoded;
}
function normalizeUploadFileOriginalName(file) {
    file.originalname = normalizeUploadOriginalName(file.originalname);
    return file;
}
function resolveUploadArea(moduleName, sceneName) {
    const module = normalizeAreaPart(moduleName);
    const scene = normalizeAreaPart(sceneName);
    const code = module && scene ? `${module}/${scene}` : DEFAULT_UPLOAD_AREA_CODE;
    const area = UPLOAD_AREAS[code];
    if (!area) {
        throw new common_1.BadRequestException(`upload area is not supported: ${code}`);
    }
    return area;
}
function resolveUploadAreaFromRequest(request) {
    const moduleName = getRequestValue(request.params?.module) ??
        getRequestValue(request.query?.module) ??
        'policy';
    const sceneName = getRequestValue(request.params?.scene) ??
        getRequestValue(request.query?.scene) ??
        'file';
    return resolveUploadArea(moduleName, sceneName);
}
function buildUploadRelativeDirectory(area, date = new Date()) {
    const { month, year } = getDateSegments(date);
    return node_path_1.posix.join(area.directory, year, month);
}
function ensureUploadAreaDirectory(area, date = new Date()) {
    const relativeDirectory = buildUploadRelativeDirectory(area, date);
    const absoluteDirectory = (0, node_path_1.join)(ensureUploadRootDirectory(), ...relativeDirectory.split('/'));
    if (!(0, node_fs_1.existsSync)(absoluteDirectory)) {
        (0, node_fs_1.mkdirSync)(absoluteDirectory, { recursive: true });
    }
    return absoluteDirectory;
}
function normalizeStoredUploadPath(value) {
    if (value === undefined || value === null) {
        return null;
    }
    let text = value.trim();
    if (!text) {
        return null;
    }
    text = text.replace(/\\/g, '/');
    if (HTTP_URL_PATTERN.test(text)) {
        try {
            text = new URL(text).pathname;
        }
        catch {
            return value.trim();
        }
    }
    const uploadsMarker = '/uploads/';
    const markerIndex = text.toLowerCase().lastIndexOf(uploadsMarker);
    if (markerIndex >= 0) {
        text = text.slice(markerIndex + uploadsMarker.length);
    }
    else if (text.toLowerCase().startsWith(`${UPLOAD_ROOT_DIR}/`)) {
        text = text.slice(UPLOAD_ROOT_DIR.length + 1);
    }
    while (text.startsWith('/')) {
        text = text.slice(1);
    }
    return text || null;
}
function resolveStoredUploadAbsolutePath(value) {
    const storedPath = normalizeStoredUploadPath(value);
    if (!storedPath) {
        throw new common_1.BadRequestException('file path is invalid');
    }
    const normalizedPath = node_path_1.posix.normalize(storedPath).replace(/^\/+/, '');
    if (normalizedPath === '..' ||
        normalizedPath.startsWith('../') ||
        normalizedPath.includes('/../')) {
        throw new common_1.BadRequestException('file path is invalid');
    }
    const uploadRoot = ensureUploadRootDirectory();
    const absolutePath = (0, node_path_1.resolve)(uploadRoot, ...normalizedPath.split('/'));
    const rootPath = (0, node_path_1.resolve)(uploadRoot);
    if (absolutePath !== rootPath && !absolutePath.startsWith(`${rootPath}${node_path_1.sep}`)) {
        throw new common_1.BadRequestException('file path is invalid');
    }
    return {
        absolutePath,
        storedPath: normalizedPath,
    };
}
function buildUploadAccessPath(value) {
    const storedPath = normalizeStoredUploadPath(value);
    if (!storedPath) {
        return null;
    }
    if (HTTP_URL_PATTERN.test(storedPath)) {
        return storedPath;
    }
    return `${UPLOAD_URL_PREFIX}${storedPath}`;
}
function buildUploadPublicUrl(value, request) {
    const accessPath = buildUploadAccessPath(value);
    if (!accessPath) {
        return null;
    }
    if (HTTP_URL_PATTERN.test(accessPath)) {
        return accessPath;
    }
    if (!request) {
        return accessPath;
    }
    const forwardedProtocol = request.get('x-forwarded-proto')?.split(',')[0]?.trim();
    const forwardedHost = request.get('x-forwarded-host')?.split(',')[0]?.trim();
    const protocol = forwardedProtocol || request.protocol;
    const host = forwardedHost || request.get('host') || '';
    return host ? `${protocol}://${host}${accessPath}` : accessPath;
}
function isUploadExtensionAllowed(area, originalName) {
    const extension = (0, node_path_1.extname)(originalName || '').toLowerCase();
    return area.allowedExtensions.includes(extension);
}
function getUploadAllowedExtensions(area) {
    return [...area.allowedExtensions];
}
