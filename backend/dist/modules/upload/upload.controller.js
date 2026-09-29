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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const node_fs_1 = require("node:fs");
const promises_1 = require("node:fs/promises");
const node_path_1 = require("node:path");
const node_stream_1 = require("node:stream");
const promises_2 = require("node:stream/promises");
const access_token_guard_1 = require("../../common/guards/access-token.guard");
const upload_util_1 = require("../../common/utils/upload.util");
const MAX_STREAM_UPLOAD_BYTES = 20 * 1024 * 1024;
function createUploadInterceptorOptions() {
    return {
        fileFilter: (req, file, callback) => {
            try {
                const request = req;
                const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
                const area = (0, upload_util_1.resolveUploadAreaFromRequest)(request);
                if (!(0, upload_util_1.isUploadExtensionAllowed)(area, uploadFile.originalname)) {
                    callback(new common_1.BadRequestException(`file extension is not allowed, supported: ${(0, upload_util_1.getUploadAllowedExtensions)(area).join(', ')}`), false);
                    return;
                }
                callback(null, true);
            }
            catch (error) {
                callback(error, false);
            }
        },
        storage: (0, multer_1.diskStorage)({
            destination: (req, _file, callback) => {
                try {
                    const area = (0, upload_util_1.resolveUploadAreaFromRequest)(req);
                    callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(area));
                }
                catch (error) {
                    callback(error, '');
                }
            },
            filename: (_req, file, callback) => {
                const uploadFile = file;
                callback(null, (0, upload_util_1.createUploadFileName)(uploadFile.originalname));
            },
        }),
    };
}
let UploadController = class UploadController {
    async uploadStream(request, moduleName, sceneName, filename) {
        const area = (0, upload_util_1.resolveUploadArea)(moduleName, sceneName);
        const originalName = (0, upload_util_1.normalizeUploadOriginalName)(filename);
        if (!(0, upload_util_1.isUploadExtensionAllowed)(area, originalName)) {
            throw new common_1.BadRequestException(`file extension is not allowed, supported: ${(0, upload_util_1.getUploadAllowedExtensions)(area).join(', ')}`);
        }
        const safeName = (0, upload_util_1.createUploadFileName)(originalName);
        const absoluteDirectory = (0, upload_util_1.ensureUploadAreaDirectory)(area);
        const absolutePath = `${absoluteDirectory}/${safeName}`;
        const contentLength = Number(request.headers['content-length'] ?? 0);
        if (contentLength > MAX_STREAM_UPLOAD_BYTES) {
            throw new common_1.PayloadTooLargeException('file exceeds the 20 MiB upload limit');
        }
        try {
            await (0, promises_2.pipeline)(request, this.createSizeLimitedStream(), (0, node_fs_1.createWriteStream)(absolutePath));
        }
        catch (error) {
            await (0, promises_1.unlink)(absolutePath).catch(() => undefined);
            throw error;
        }
        const storedPath = (0, upload_util_1.normalizeStoredUploadPath)(absolutePath);
        if (!storedPath) {
            throw new common_1.BadRequestException('file path is invalid');
        }
        const fileStat = await (0, promises_1.stat)(absolutePath);
        return {
            module: area.module,
            name: originalName,
            path: storedPath,
            scene: area.scene,
            size: fileStat.size,
            streamUrl: this.buildStreamPublicUrl(storedPath, request),
            url: (0, upload_util_1.buildUploadPublicUrl)(storedPath, request),
        };
    }
    async downloadStream(params, response) {
        const pathValue = params[0] ?? params.path;
        const { absolutePath, storedPath } = (0, upload_util_1.resolveStoredUploadAbsolutePath)(pathValue);
        if (!this.isSharedStreamPath(storedPath)) {
            throw new common_1.ForbiddenException('This file must be accessed through its business authorization endpoint');
        }
        const fileStat = await (0, promises_1.stat)(absolutePath).catch(() => null);
        if (!fileStat?.isFile()) {
            throw new common_1.NotFoundException('file does not exist');
        }
        const filename = (0, node_path_1.basename)(storedPath);
        response.setHeader('Content-Length', String(fileStat.size));
        response.setHeader('Content-Type', this.resolveContentType(filename));
        response.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(filename)}"`);
        await (0, promises_2.pipeline)((0, node_fs_1.createReadStream)(absolutePath), response);
    }
    uploadDefault(file, request, moduleName, sceneName) {
        return this.buildUploadResponse(file, request, (0, upload_util_1.resolveUploadArea)(moduleName, sceneName));
    }
    uploadByArea(file, request, moduleName, sceneName) {
        return this.buildUploadResponse(file, request, (0, upload_util_1.resolveUploadArea)(moduleName, sceneName));
    }
    buildUploadResponse(file, request, area) {
        if (!file?.path) {
            throw new common_1.BadRequestException('file upload failed');
        }
        const path = (0, upload_util_1.normalizeStoredUploadPath)(file.path);
        if (!path) {
            throw new common_1.BadRequestException('file path is invalid');
        }
        return {
            module: area.module,
            name: file.originalname,
            path,
            scene: area.scene,
            size: file.size,
            url: (0, upload_util_1.buildUploadPublicUrl)(path, request),
        };
    }
    resolveContentType(filename) {
        const extension = (0, node_path_1.extname)(filename).toLowerCase();
        const types = {
            '.gif': 'image/gif',
            '.jpeg': 'image/jpeg',
            '.jpg': 'image/jpeg',
            '.pdf': 'application/pdf',
            '.png': 'image/png',
            '.svg': 'image/svg+xml',
            '.txt': 'text/plain; charset=utf-8',
            '.webp': 'image/webp',
        };
        return types[extension] ?? 'application/octet-stream';
    }
    isSharedStreamPath(storedPath) {
        return (storedPath.startsWith('policy/') ||
            storedPath.startsWith('user/avatar/'));
    }
    createSizeLimitedStream() {
        let receivedBytes = 0;
        return new node_stream_1.Transform({
            transform: (chunk, _encoding, callback) => {
                receivedBytes += chunk.length;
                if (receivedBytes > MAX_STREAM_UPLOAD_BYTES) {
                    callback(new common_1.PayloadTooLargeException('file exceeds the 20 MiB upload limit'));
                    return;
                }
                callback(null, chunk);
            },
        });
    }
    buildStreamPublicUrl(storedPath, request) {
        const accessPath = `/upload/stream/${storedPath}`;
        const forwardedProtocol = request.get('x-forwarded-proto')?.split(',')[0]?.trim();
        const forwardedHost = request.get('x-forwarded-host')?.split(',')[0]?.trim();
        const protocol = forwardedProtocol || request.protocol;
        const host = forwardedHost || request.get('host') || '';
        return host ? `${protocol}://${host}${accessPath}` : accessPath;
    }
};
exports.UploadController = UploadController;
__decorate([
    (0, common_1.Put)('stream/:module/:scene/:filename'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('module')),
    __param(2, (0, common_1.Param)('scene')),
    __param(3, (0, common_1.Param)('filename')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadStream", null);
__decorate([
    (0, common_1.Get)('stream/*'),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "downloadStream", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', createUploadInterceptorOptions())),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Query)('module')),
    __param(3, (0, common_1.Query)('scene')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String, String]),
    __metadata("design:returntype", void 0)
], UploadController.prototype, "uploadDefault", null);
__decorate([
    (0, common_1.Post)(':module/:scene'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', createUploadInterceptorOptions())),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Param)('module')),
    __param(3, (0, common_1.Param)('scene')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String, String]),
    __metadata("design:returntype", void 0)
], UploadController.prototype, "uploadByArea", null);
exports.UploadController = UploadController = __decorate([
    (0, common_1.Controller)('upload'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard)
], UploadController);
