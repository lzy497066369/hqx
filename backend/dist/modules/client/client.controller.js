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
exports.ClientController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const node_path_1 = require("node:path");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const require_portal_decorator_1 = require("../../common/decorators/require-portal.decorator");
const access_token_guard_1 = require("../../common/guards/access-token.guard");
const portal_guard_1 = require("../../common/guards/portal.guard");
const upload_util_1 = require("../../common/utils/upload.util");
const dto_1 = require("./dto");
const client_service_1 = require("./client.service");
const MATERIAL_UPLOAD_AREA = (0, upload_util_1.resolveUploadArea)('enterprise', 'attachment');
function createMaterialUploadInterceptorOptions() {
    return {
        fileFilter: (_req, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            if (!(0, upload_util_1.isUploadExtensionAllowed)(MATERIAL_UPLOAD_AREA, uploadFile.originalname ?? '')) {
                callback(new common_1.BadRequestException(`file extension is not allowed, supported: ${(0, upload_util_1.getUploadAllowedExtensions)(MATERIAL_UPLOAD_AREA).join(', ')}`), false);
                return;
            }
            callback(null, true);
        },
        storage: (0, multer_1.diskStorage)({
            destination: (_req, _file, callback) => {
                callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(MATERIAL_UPLOAD_AREA));
            },
            filename: (_req, file, callback) => {
                const uploadFile = file;
                callback(null, (0, upload_util_1.createUploadFileName)(uploadFile.originalname));
            },
        }),
    };
}
function createIpRecognitionUploadInterceptorOptions() {
    return {
        fileFilter: (_req, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            const extension = (0, node_path_1.extname)(uploadFile.originalname ?? '').toLowerCase();
            const mimeType = uploadFile.mimetype?.toLowerCase();
            const isPdf = extension === '.pdf' ||
                mimeType === 'application/pdf' ||
                mimeType === 'application/x-pdf';
            if (!isPdf) {
                callback(new common_1.BadRequestException('知识产权识别仅支持 PDF 文件'), false);
                return;
            }
            callback(null, true);
        },
        limits: {
            fileSize: 20 * 1024 * 1024,
            files: 20,
        },
        storage: (0, multer_1.diskStorage)({
            destination: (_req, _file, callback) => {
                callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(MATERIAL_UPLOAD_AREA));
            },
            filename: (_req, file, callback) => {
                const uploadFile = file;
                callback(null, (0, upload_util_1.createUploadFileName)(uploadFile.originalname));
            },
        }),
    };
}
function createEmployeeImportUploadInterceptorOptions() {
    const allowedExtensions = new Set(['.xls', '.xlsm', '.xlsx']);
    return {
        fileFilter: (_req, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            const extension = (0, node_path_1.extname)(uploadFile.originalname ?? '').toLowerCase();
            if (!allowedExtensions.has(extension)) {
                callback(new common_1.BadRequestException('员工花名册仅支持 Excel 文件（.xlsx、.xlsm、.xls）'), false);
                return;
            }
            callback(null, true);
        },
        limits: {
            fileSize: 20 * 1024 * 1024,
            files: 1,
        },
        storage: (0, multer_1.diskStorage)({
            destination: (_req, _file, callback) => {
                callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(MATERIAL_UPLOAD_AREA));
            },
            filename: (_req, file, callback) => {
                const uploadFile = file;
                callback(null, (0, upload_util_1.createUploadFileName)(uploadFile.originalname));
            },
        }),
    };
}
function createFinanceAiUploadInterceptorOptions() {
    const allowedExtensions = new Set(['.csv', '.jpg', '.jpeg', '.pdf', '.png', '.xls', '.xlsx']);
    return {
        fileFilter: (_req, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            const extension = (0, node_path_1.extname)(uploadFile.originalname ?? '').toLowerCase();
            if (!allowedExtensions.has(extension)) {
                callback(new common_1.BadRequestException('财税 AI 解析支持 PDF、图片、CSV 和 Excel 文件'), false);
                return;
            }
            callback(null, true);
        },
        limits: {
            fileSize: 30 * 1024 * 1024,
            files: 10,
        },
        storage: (0, multer_1.diskStorage)({
            destination: (_req, _file, callback) => {
                callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(MATERIAL_UPLOAD_AREA));
            },
            filename: (_req, file, callback) => {
                const uploadFile = file;
                callback(null, (0, upload_util_1.createUploadFileName)(uploadFile.originalname));
            },
        }),
    };
}
function createEnterpriseMediaUploadInterceptorOptions() {
    const allowedExtensions = new Set(['.jpeg', '.jpg', '.png', '.webp']);
    return {
        fileFilter: (_req, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            const extension = (0, node_path_1.extname)(uploadFile.originalname ?? '').toLowerCase();
            if (!allowedExtensions.has(extension)) {
                callback(new common_1.BadRequestException('Enterprise media supports JPG, PNG, and WebP images only'), false);
                return;
            }
            callback(null, true);
        },
        limits: {
            fileSize: 10 * 1024 * 1024,
            files: 10,
        },
        storage: (0, multer_1.diskStorage)({
            destination: (_req, _file, callback) => {
                callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(MATERIAL_UPLOAD_AREA));
            },
            filename: (_req, file, callback) => {
                const uploadFile = file;
                callback(null, (0, upload_util_1.createUploadFileName)(uploadFile.originalname));
            },
        }),
    };
}
let ClientController = class ClientController {
    constructor(clientService) {
        this.clientService = clientService;
    }
    getMe(user) {
        return this.clientService.getClientMe(user.id);
    }
    updateMe(user, body) {
        return this.clientService.updateClientMe(user.id, body);
    }
    getCompanies(user) {
        return this.clientService.getClientCompanies(user.id);
    }
    getCurrentCompany(user) {
        return this.clientService.getCurrentClientCompany(user.id);
    }
    switchCurrentCompany(user, body) {
        return this.clientService.switchCurrentClientCompany(user, body);
    }
    bindCompany(user, body) {
        return this.clientService.bindClientCompany(user.id, body);
    }
    getEnterpriseProfile(user) {
        return this.clientService.getClientEnterpriseProfile(user.id);
    }
    updateEnterpriseProfile(user, body) {
        return this.clientService.updateClientEnterpriseProfile(user.id, body);
    }
    getEnterpriseBasicProfile(user) {
        return this.clientService.getClientEnterpriseBasicProfile(user.id);
    }
    updateEnterpriseBasicProfile(user, body) {
        return this.clientService.updateClientEnterpriseBasicProfile(user.id, body);
    }
    listEnterpriseShareholders(user) {
        return this.clientService.listClientEnterpriseShareholders(user.id);
    }
    createEnterpriseShareholder(user, body) {
        return this.clientService.createClientEnterpriseShareholder(user.id, body);
    }
    updateEnterpriseShareholder(user, id, body) {
        return this.clientService.updateClientEnterpriseShareholder(user.id, id, body);
    }
    deleteEnterpriseShareholder(user, id) {
        return this.clientService.deleteClientEnterpriseShareholder(user.id, id);
    }
    getEnterpriseContacts(user) {
        return this.clientService.getClientEnterpriseContacts(user.id);
    }
    createEnterpriseContact(user, body) {
        return this.clientService.createClientEnterpriseContact(user.id, body);
    }
    updateEnterpriseContact(user, id, body) {
        return this.clientService.updateClientEnterpriseContact(user.id, id, body);
    }
    getMaterialTemplates() {
        return this.clientService.getClientMaterialTemplates();
    }
    async downloadMaterialTemplate(id, response) {
        await this.clientService.downloadClientMaterialTemplate(id, response);
    }
    uploadMaterial(user, file, templateId, request) {
        if (!file) {
            throw new common_1.BadRequestException('file upload failed');
        }
        return this.clientService.uploadClientMaterial(user.id, templateId, file, request);
    }
    getMaterials(user) {
        return this.clientService.getClientMaterials(user.id);
    }
    async previewEnterpriseMaterial(user, id, response) {
        await this.clientService.previewClientEnterpriseMaterial(user.id, id, response);
    }
    getMaterialErrors(user, id) {
        return this.clientService.getClientMaterialErrors(user.id, id);
    }
    getEnterpriseEmployeeStats(user) {
        return this.clientService.getClientEmployeeStats(user.id);
    }
    async downloadEnterpriseEmployeeTemplate(response) {
        await this.clientService.downloadClientEmployeeTemplate(response);
    }
    async exportEnterpriseEmployees(user, response) {
        await this.clientService.exportClientEmployees(user.id, response);
    }
    previewEnterpriseEmployeeImport(user, files) {
        const file = files?.[0];
        if (!file) {
            throw new common_1.BadRequestException('未收到员工花名册文件，请重新选择 Excel 文件上传');
        }
        return this.clientService.previewClientEmployeeImport(user.id, file);
    }
    confirmEnterpriseEmployeeImport(user, body) {
        return this.clientService.confirmClientEmployeeImport(user.id, body);
    }
    listPolicies(user, query, request) {
        return this.clientService.listClientPolicies(user.id, query, request);
    }
    getPolicyDetail(user, id, request) {
        return this.clientService.getClientPolicyDetail(user.id, id, request);
    }
    listProjects(user, query, request) {
        return this.clientService.listClientDeclareProjects(user.id, query, request);
    }
    getProjectDetail(user, id, regionId) {
        return this.clientService.getClientDeclareProjectDetail(user.id, id, regionId);
    }
    getProjectReadiness(user, id, regionId) {
        return this.clientService.getClientProjectReadiness(user.id, id, regionId);
    }
    getProjectMaterialReadiness(user, id, regionId) {
        return this.clientService.getClientProjectMaterialReadiness(user.id, id, regionId);
    }
    getProjectGaoxinScore(user, id, regionId) {
        return this.clientService.getClientProjectGaoxinScore(user.id, id, regionId);
    }
    getProjectSchemeScore(user, id, regionId) {
        return this.clientService.getClientProjectSchemeScore(user.id, id, regionId);
    }
    getProjectGaoxinAiDiagnosis(user, id, regionId) {
        return this.clientService.getClientProjectGaoxinAiDiagnosis(user.id, id, regionId);
    }
    createProjectMaterialCheck(user, id, body) {
        return this.clientService.createClientProjectMaterialCheck(user.id, id, body);
    }
    createDeclarationDraft(user, id, body) {
        return this.clientService.createClientDeclarationDraft(user.id, id, body.regionId);
    }
    listDeclarations(user, query) {
        return this.clientService.listClientDeclarations(user.id, query);
    }
    getDeclarationStats(user) {
        return this.clientService.getClientDeclarationStats(user.id);
    }
    getDeclarationDetail(user, id) {
        return this.clientService.getClientDeclarationDetail(user.id, id);
    }
    getDeclarationMaterialReadiness(user, id) {
        return this.clientService.getClientDeclarationMaterialReadiness(user.id, id);
    }
    getDeclarationGaoxinScore(user, id) {
        return this.clientService.getClientDeclarationGaoxinScore(user.id, id);
    }
    syncDeclarationScheme(user, id) {
        return this.clientService.syncClientDeclarationScheme(user.id, id);
    }
    advanceDeclarationFlow(user, id, body) {
        return this.clientService.advanceClientDeclarationFlow(user.id, id, body);
    }
    getDeclarationSchemeScore(user, id) {
        return this.clientService.getClientDeclarationSchemeScore(user.id, id);
    }
    getDeclarationGaoxinAiDiagnosis(user, id) {
        return this.clientService.getClientDeclarationGaoxinAiDiagnosis(user.id, id);
    }
    getDeclarationGaoxinBookDraft(user, id) {
        return this.clientService.getClientDeclarationGaoxinBookDraft(user.id, id);
    }
    saveDeclarationGaoxinBookDraft(user, id, body) {
        return this.clientService.saveClientDeclarationGaoxinBookDraft(user.id, id, body);
    }
    getDeclarationGaoxinExportReadiness(user, id) {
        return this.clientService.getClientDeclarationGaoxinExportReadiness(user.id, id);
    }
    async downloadDeclarationGaoxinExportPackage(user, id, response) {
        await this.clientService.downloadClientDeclarationGaoxinExportPackage(user.id, id, response);
    }
    createDeclarationMaterialCheck(user, id) {
        return this.clientService.createClientDeclarationMaterialCheck(user.id, id);
    }
    getEnterpriseProfileStats(user) {
        return this.clientService.getClientEnterpriseProfileStats(user.id);
    }
    recalculateEnterpriseProfileStats(user) {
        return this.clientService.recalculateClientEnterpriseProfileStats(user.id);
    }
    uploadIpRecognitionPdfs(user, files, request) {
        if (!files?.length) {
            throw new common_1.BadRequestException('请上传至少一个 PDF 文件');
        }
        return this.clientService.uploadClientIpRecognitionPdfs(user.id, files, request);
    }
    getIpRecognitionTask(user, id) {
        return this.clientService.getClientIpRecognitionTask(user.id, id);
    }
    listPropertyAiTasks(user) {
        return this.clientService.listClientPropertyAiTasks(user.id);
    }
    getPropertyEvidenceSummary(user) {
        return this.clientService.getClientPropertyEvidenceSummary(user.id);
    }
    classifyPropertyTechnologyFields(user) {
        return this.clientService.classifyClientPropertyTechnologyFields(user.id);
    }
    getPropertyAiReadiness(user) {
        return this.clientService.getClientPropertyAiReadiness(user.id);
    }
    repairPropertyEvidenceRelations(user) {
        return this.clientService.repairClientPropertyEvidenceRelations(user.id);
    }
    createIpRecognitionTask(user, body, request) {
        return this.clientService.createClientIpRecognitionTask(user.id, body, request);
    }
    listIpRecognitionDrafts(user, request) {
        return this.clientService.listClientIpRecognitionDrafts(user.id, request);
    }
    patchIpRecognitionDraft(user, id, body, request) {
        return this.clientService.updateClientIpRecognitionDraft(user.id, id, body, request);
    }
    uploadFinanceAiParseFiles(user, files, request) {
        if (!files?.length) {
            throw new common_1.BadRequestException('请上传至少一个财税文件');
        }
        return this.clientService.uploadClientFinanceAiParseFiles(user.id, files, request);
    }
    listFinanceAiParseDrafts(user, request) {
        return this.clientService.listClientFinanceAiParseDrafts(user.id, request);
    }
    approveFinanceAiParseDrafts(user, body) {
        return this.clientService.approveClientFinanceAiParseDrafts(user.id, body);
    }
    rejectFinanceAiParseDrafts(user, body) {
        return this.clientService.rejectClientFinanceAiParseDrafts(user.id, body);
    }
    deleteFinanceAiParseDraft(user, id) {
        return this.clientService.deleteClientFinanceAiParseDraft(user.id, id);
    }
    updateIpRecognitionDraft(user, id, body, request) {
        return this.clientService.updateClientIpRecognitionDraft(user.id, id, body, request);
    }
    approveIpRecognitionDrafts(user, body) {
        return this.clientService.approveClientIpRecognitionDrafts(user.id, body);
    }
    rejectIpRecognitionDrafts(user, body) {
        return this.clientService.rejectClientIpRecognitionDrafts(user.id, body);
    }
    deleteIpRecognitionDraft(user, id) {
        return this.clientService.deleteClientIpRecognitionDraft(user.id, id);
    }
    retryIpRecognitionDrafts(user, body) {
        return this.clientService.retryClientIpRecognitionDrafts(user.id, body);
    }
    listTransformationGenerationSources(user) {
        return this.clientService.listClientTransformationGenerationSources(user.id);
    }
    createTransformationGenerationTask(user, body) {
        return this.clientService.createClientTransformationGenerationTask(user.id, body);
    }
    getTransformationGenerationTask(user, id) {
        return this.clientService.getClientPropertyGenerationTask(user.id, id, 'transformation_generation');
    }
    listTransformationGenerationDrafts(user) {
        return this.clientService.listClientTransformationGenerationDrafts(user.id);
    }
    patchTransformationGenerationDraft(user, id, body) {
        return this.clientService.updateClientTransformationGenerationDraft(user.id, id, body);
    }
    updateTransformationGenerationDraft(user, id, body) {
        return this.clientService.updateClientTransformationGenerationDraft(user.id, id, body);
    }
    approveTransformationGenerationDrafts(user, body) {
        return this.clientService.approveClientTransformationGenerationDrafts(user.id, body);
    }
    rejectTransformationGenerationDrafts(user, body) {
        return this.clientService.rejectClientTransformationGenerationDrafts(user.id, body);
    }
    deleteTransformationGenerationDraft(user, id) {
        return this.clientService.deleteClientTransformationGenerationDraft(user.id, id);
    }
    listResearchGenerationSources(user) {
        return this.clientService.listClientResearchGenerationSources(user.id);
    }
    createResearchGenerationTask(user, body) {
        return this.clientService.createClientResearchGenerationTask(user.id, body);
    }
    createResearchAutoMatchTask(user, body) {
        return this.clientService.createClientResearchAutoMatchTask(user.id, body);
    }
    previewResearchAutoMatch(user, body) {
        return this.clientService.previewClientResearchAutoMatch(user.id, body);
    }
    getResearchGenerationTask(user, id) {
        return this.clientService.getClientPropertyGenerationTask(user.id, id, 'research_generation');
    }
    listResearchGenerationDrafts(user) {
        return this.clientService.listClientResearchGenerationDrafts(user.id);
    }
    patchResearchGenerationDraft(user, id, body) {
        return this.clientService.updateClientResearchGenerationDraft(user.id, id, body);
    }
    updateResearchGenerationDraft(user, id, body) {
        return this.clientService.updateClientResearchGenerationDraft(user.id, id, body);
    }
    approveResearchGenerationDrafts(user, body) {
        return this.clientService.approveClientResearchGenerationDrafts(user.id, body);
    }
    rejectResearchGenerationDrafts(user, body) {
        return this.clientService.rejectClientResearchGenerationDrafts(user.id, body);
    }
    deleteResearchGenerationDrafts(user, body) {
        return this.clientService.deleteClientResearchGenerationDrafts(user.id, body);
    }
    deleteResearchGenerationDraft(user, id) {
        return this.clientService.deleteClientResearchGenerationDraft(user.id, id);
    }
    listProductServiceGenerationSources(user) {
        return this.clientService.listClientProductServiceGenerationSources(user.id);
    }
    createProductServiceGenerationTask(user, body) {
        return this.clientService.createClientProductServiceGenerationTask(user.id, body);
    }
    getProductServiceGenerationTask(user, id) {
        return this.clientService.getClientPropertyGenerationTask(user.id, id, 'product_service_generation');
    }
    listProductServiceGenerationDrafts(user) {
        return this.clientService.listClientProductServiceGenerationDrafts(user.id);
    }
    patchProductServiceGenerationDraft(user, id, body) {
        return this.clientService.updateClientProductServiceGenerationDraft(user.id, id, body);
    }
    updateProductServiceGenerationDraft(user, id, body) {
        return this.clientService.updateClientProductServiceGenerationDraft(user.id, id, body);
    }
    duplicateProductServiceGenerationDraft(user, id) {
        return this.clientService.duplicateClientProductServiceGenerationDraft(user.id, id);
    }
    deleteProductServiceGenerationDraft(user, id) {
        return this.clientService.deleteClientProductServiceGenerationDraft(user.id, id);
    }
    approveProductServiceGenerationDrafts(user, body) {
        return this.clientService.approveClientProductServiceGenerationDrafts(user.id, body);
    }
    rejectProductServiceGenerationDrafts(user, body) {
        return this.clientService.rejectClientProductServiceGenerationDrafts(user.id, body);
    }
    getGaoxinDocumentPackage(user) {
        return this.clientService.getClientGaoxinDocumentPackage(user.id);
    }
    adoptGaoxinDocumentPackage(user, body) {
        return this.clientService.adoptClientGaoxinDocumentPackage(user.id, body);
    }
    listEnterpriseRecords(user, moduleKey, tabKey) {
        return this.clientService.listClientEnterpriseRecords(user.id, moduleKey, tabKey);
    }
    async previewEnterpriseRecordFile(user, moduleKey, tabKey, id, filePath, response) {
        await this.clientService.previewClientEnterpriseRecordFile(user.id, moduleKey, tabKey, id, filePath, response);
    }
    uploadEnterpriseMedia(user, files) {
        if (!files?.length) {
            throw new common_1.BadRequestException('Please upload at least one image');
        }
        return this.clientService.uploadClientEnterpriseMedia(user.id, files);
    }
    async previewEnterpriseMediaFile(user, type, id, filePath, response) {
        await this.clientService.previewClientEnterpriseMediaFile(user.id, type, id, filePath, response);
    }
    createEnterpriseRecord(user, moduleKey, tabKey, body) {
        return this.clientService.createClientEnterpriseRecord(user.id, moduleKey, tabKey, body);
    }
    updateEnterpriseRecord(user, moduleKey, tabKey, id, body) {
        return this.clientService.updateClientEnterpriseRecord(user.id, moduleKey, tabKey, id, body);
    }
    deleteEnterpriseRecord(user, moduleKey, tabKey, id) {
        return this.clientService.deleteClientEnterpriseRecord(user.id, moduleKey, tabKey, id);
    }
    clearEnterpriseRecordsByTab(user, moduleKey, tabKey) {
        return this.clientService.clearClientEnterpriseRecordsByTab(user.id, moduleKey, tabKey);
    }
    clearEnterpriseRecordsByModule(user, moduleKey) {
        return this.clientService.clearClientEnterpriseRecordsByModule(user.id, moduleKey);
    }
    listEnterpriseCertificates(user) {
        return this.clientService.listClientEnterpriseRecords(user.id, 'media', 'certificates');
    }
    createEnterpriseCertificate(user, data) {
        return this.clientService.createClientEnterpriseRecord(user.id, 'media', 'certificates', {
            data,
        });
    }
    deleteEnterpriseCertificate(user, id) {
        return this.clientService.deleteClientEnterpriseRecord(user.id, 'media', 'certificates', id);
    }
    async batchDeleteEnterpriseCertificates(user, ids = []) {
        await Promise.all(ids.map((id) => this.clientService.deleteClientEnterpriseRecord(user.id, 'media', 'certificates', String(id))));
        return { success: true };
    }
    listEnterprisePhotos(user) {
        return this.clientService.listClientEnterpriseRecords(user.id, 'media', 'photos');
    }
    async getEnterprisePhotoStats(user) {
        const result = await this.clientService.listClientEnterpriseRecords(user.id, 'media', 'photos');
        const countByStatus = (status) => result.items.filter((item) => Number(item.photo_status) === status).length;
        return {
            equipment: countByStatus(3),
            product: countByStatus(4),
            site: countByStatus(1),
            total: result.total,
            training: countByStatus(2),
        };
    }
    createEnterprisePhoto(user, data) {
        return this.clientService.createClientEnterpriseRecord(user.id, 'media', 'photos', {
            data,
        });
    }
    deleteEnterprisePhoto(user, id) {
        return this.clientService.deleteClientEnterpriseRecord(user.id, 'media', 'photos', id);
    }
    async listEnterpriseAccounts(user) {
        const result = await this.clientService.listClientEnterpriseRecords(user.id, 'account', 'accounts');
        return result.items;
    }
    async getEnterpriseAccount(user, id) {
        const result = await this.clientService.listClientEnterpriseRecords(user.id, 'account', 'accounts');
        return result.items.find((item) => String(item.id) === String(id)) ?? null;
    }
    createEnterpriseAccount(user, data) {
        return this.clientService.createClientEnterpriseRecord(user.id, 'account', 'accounts', { data });
    }
    updateEnterpriseAccount(user, id, data) {
        return this.clientService.updateClientEnterpriseRecord(user.id, 'account', 'accounts', id, { data });
    }
    deleteEnterpriseAccount(user, id) {
        return this.clientService.deleteClientEnterpriseRecord(user.id, 'account', 'accounts', id);
    }
};
exports.ClientController = ClientController;
__decorate([
    (0, common_1.Get)('me'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getMe", null);
__decorate([
    (0, common_1.Put)('me'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.UpdateClientMeDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateMe", null);
__decorate([
    (0, common_1.Get)('companies'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getCompanies", null);
__decorate([
    (0, common_1.Get)('companies/current'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getCurrentCompany", null);
__decorate([
    (0, common_1.Put)('companies/current'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.SwitchCurrentCompanyDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "switchCurrentCompany", null);
__decorate([
    (0, common_1.Post)('companies/bind'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.BindCompanyDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "bindCompany", null);
__decorate([
    (0, common_1.Get)('enterprise/profile'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getEnterpriseProfile", null);
__decorate([
    (0, common_1.Put)('enterprise/profile'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.UpdateClientEnterpriseProfileDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateEnterpriseProfile", null);
__decorate([
    (0, common_1.Get)('enterprise/basic-profile'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getEnterpriseBasicProfile", null);
__decorate([
    (0, common_1.Put)('enterprise/basic-profile'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.SaveClientEnterpriseBasicProfileDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateEnterpriseBasicProfile", null);
__decorate([
    (0, common_1.Get)('enterprise/basic-profile/shareholders'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listEnterpriseShareholders", null);
__decorate([
    (0, common_1.Post)('enterprise/basic-profile/shareholders'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.SaveClientEnterpriseShareholderDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createEnterpriseShareholder", null);
__decorate([
    (0, common_1.Put)('enterprise/basic-profile/shareholders/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.SaveClientEnterpriseShareholderDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateEnterpriseShareholder", null);
__decorate([
    (0, common_1.Delete)('enterprise/basic-profile/shareholders/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteEnterpriseShareholder", null);
__decorate([
    (0, common_1.Get)('enterprise/contacts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getEnterpriseContacts", null);
__decorate([
    (0, common_1.Post)('enterprise/contacts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.SaveClientEnterpriseContactDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createEnterpriseContact", null);
__decorate([
    (0, common_1.Put)('enterprise/contacts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.SaveClientEnterpriseContactDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateEnterpriseContact", null);
__decorate([
    (0, common_1.Get)('material-templates'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getMaterialTemplates", null);
__decorate([
    (0, common_1.Get)('material-templates/:id/download'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "downloadMaterialTemplate", null);
__decorate([
    (0, common_1.Post)('materials/upload'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', createMaterialUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)('templateId')),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, String, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "uploadMaterial", null);
__decorate([
    (0, common_1.Get)('materials'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getMaterials", null);
__decorate([
    (0, common_1.Get)('enterprise/materials/:id/preview'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "previewEnterpriseMaterial", null);
__decorate([
    (0, common_1.Get)('materials/:id/errors'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getMaterialErrors", null);
__decorate([
    (0, common_1.Get)('enterprise/employees/stats'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getEnterpriseEmployeeStats", null);
__decorate([
    (0, common_1.Get)('enterprise/employees/template'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "downloadEnterpriseEmployeeTemplate", null);
__decorate([
    (0, common_1.Get)('enterprise/employees/export'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "exportEnterpriseEmployees", null);
__decorate([
    (0, common_1.Post)('enterprise/employees/import/preview'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('file', 1, createEmployeeImportUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "previewEnterpriseEmployeeImport", null);
__decorate([
    (0, common_1.Post)('enterprise/employees/import/confirm'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "confirmEnterpriseEmployeeImport", null);
__decorate([
    (0, common_1.Get)('policies'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listPolicies", null);
__decorate([
    (0, common_1.Get)('policies/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getPolicyDetail", null);
__decorate([
    (0, common_1.Get)('projects'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Query)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listProjects", null);
__decorate([
    (0, common_1.Get)('projects/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('regionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getProjectDetail", null);
__decorate([
    (0, common_1.Get)('projects/:id/readiness'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('regionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getProjectReadiness", null);
__decorate([
    (0, common_1.Get)('projects/:id/material-readiness'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('regionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getProjectMaterialReadiness", null);
__decorate([
    (0, common_1.Get)('projects/:id/gaoxin-score'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('regionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getProjectGaoxinScore", null);
__decorate([
    (0, common_1.Get)('projects/:id/scheme-score'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('regionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getProjectSchemeScore", null);
__decorate([
    (0, common_1.Get)('projects/:id/ai-diagnosis'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Query)('regionId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getProjectGaoxinAiDiagnosis", null);
__decorate([
    (0, common_1.Post)('projects/:id/material-check'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.ClientProjectMaterialCheckDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createProjectMaterialCheck", null);
__decorate([
    (0, common_1.Post)('projects/:id/declarations'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.ClientProjectMaterialCheckDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createDeclarationDraft", null);
__decorate([
    (0, common_1.Get)('declarations'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listDeclarations", null);
__decorate([
    (0, common_1.Get)('declarations/stats'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getDeclarationStats", null);
__decorate([
    (0, common_1.Get)('declarations/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getDeclarationDetail", null);
__decorate([
    (0, common_1.Get)('declarations/:id/material-readiness'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getDeclarationMaterialReadiness", null);
__decorate([
    (0, common_1.Get)('declarations/:id/gaoxin-score'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getDeclarationGaoxinScore", null);
__decorate([
    (0, common_1.Post)('declarations/:id/sync-scheme'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "syncDeclarationScheme", null);
__decorate([
    (0, common_1.Post)('declarations/:id/flow/advance'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.ClientDeclarationFlowActionDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "advanceDeclarationFlow", null);
__decorate([
    (0, common_1.Get)('declarations/:id/scheme-score'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getDeclarationSchemeScore", null);
__decorate([
    (0, common_1.Get)('declarations/:id/ai-diagnosis'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getDeclarationGaoxinAiDiagnosis", null);
__decorate([
    (0, common_1.Get)('declarations/:id/gaoxin-book'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getDeclarationGaoxinBookDraft", null);
__decorate([
    (0, common_1.Put)('declarations/:id/gaoxin-book'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.SaveClientGaoxinBookDraftDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "saveDeclarationGaoxinBookDraft", null);
__decorate([
    (0, common_1.Get)('declarations/:id/gaoxin-export-readiness'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getDeclarationGaoxinExportReadiness", null);
__decorate([
    (0, common_1.Get)('declarations/:id/gaoxin-export-package'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "downloadDeclarationGaoxinExportPackage", null);
__decorate([
    (0, common_1.Post)('declarations/:id/material-check'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createDeclarationMaterialCheck", null);
__decorate([
    (0, common_1.Get)('enterprise-profile/stats'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getEnterpriseProfileStats", null);
__decorate([
    (0, common_1.Post)('enterprise-profile/stats/recalculate'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "recalculateEnterpriseProfileStats", null);
__decorate([
    (0, common_1.Post)('enterprise/property/ip-recognition/uploads'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 20, createIpRecognitionUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "uploadIpRecognitionPdfs", null);
__decorate([
    (0, common_1.Get)('enterprise/property/ip-recognition/tasks/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getIpRecognitionTask", null);
__decorate([
    (0, common_1.Get)('enterprise/property/ai-tasks'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listPropertyAiTasks", null);
__decorate([
    (0, common_1.Get)('enterprise/property/evidence-summary'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getPropertyEvidenceSummary", null);
__decorate([
    (0, common_1.Post)('enterprise/property/technology-fields/classify'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "classifyPropertyTechnologyFields", null);
__decorate([
    (0, common_1.Get)('enterprise/property/ai-readiness'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getPropertyAiReadiness", null);
__decorate([
    (0, common_1.Post)('enterprise/property/evidence-relations/repair'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "repairPropertyEvidenceRelations", null);
__decorate([
    (0, common_1.Post)('enterprise/property/ip-recognition/tasks'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CreateClientIpRecognitionTaskDto, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createIpRecognitionTask", null);
__decorate([
    (0, common_1.Get)('enterprise/property/ip-recognition/drafts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listIpRecognitionDrafts", null);
__decorate([
    (0, common_1.Patch)('enterprise/property/ip-recognition/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateClientAiDraftDto, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "patchIpRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprise/finance/ai-parse/uploads'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, createFinanceAiUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "uploadFinanceAiParseFiles", null);
__decorate([
    (0, common_1.Get)('enterprise/finance/ai-parse/drafts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listFinanceAiParseDrafts", null);
__decorate([
    (0, common_1.Post)('enterprise/finance/ai-parse/approve'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "approveFinanceAiParseDrafts", null);
__decorate([
    (0, common_1.Post)('enterprise/finance/ai-parse/reject'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "rejectFinanceAiParseDrafts", null);
__decorate([
    (0, common_1.Delete)('enterprise/finance/ai-parse/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteFinanceAiParseDraft", null);
__decorate([
    (0, common_1.Put)('enterprise/property/ip-recognition/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateClientAiDraftDto, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateIpRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprise/property/ip-recognition/approve'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "approveIpRecognitionDrafts", null);
__decorate([
    (0, common_1.Post)('enterprise/property/ip-recognition/reject'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "rejectIpRecognitionDrafts", null);
__decorate([
    (0, common_1.Delete)('enterprise/property/ip-recognition/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteIpRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprise/property/ip-recognition/retry'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "retryIpRecognitionDrafts", null);
__decorate([
    (0, common_1.Get)('enterprise/property/transformation/generation/sources'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listTransformationGenerationSources", null);
__decorate([
    (0, common_1.Post)('enterprise/property/transformation/generation/tasks'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CreateClientTransformationGenerationDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createTransformationGenerationTask", null);
__decorate([
    (0, common_1.Get)('enterprise/property/transformation/generation/tasks/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getTransformationGenerationTask", null);
__decorate([
    (0, common_1.Get)('enterprise/property/transformation/generation/drafts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listTransformationGenerationDrafts", null);
__decorate([
    (0, common_1.Patch)('enterprise/property/transformation/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateClientAiDraftDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "patchTransformationGenerationDraft", null);
__decorate([
    (0, common_1.Put)('enterprise/property/transformation/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateClientAiDraftDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateTransformationGenerationDraft", null);
__decorate([
    (0, common_1.Post)('enterprise/property/transformation/generation/approve'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "approveTransformationGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprise/property/transformation/generation/reject'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "rejectTransformationGenerationDrafts", null);
__decorate([
    (0, common_1.Delete)('enterprise/property/transformation/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteTransformationGenerationDraft", null);
__decorate([
    (0, common_1.Get)('enterprise/property/research/generation/sources'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listResearchGenerationSources", null);
__decorate([
    (0, common_1.Post)('enterprise/property/research/generation/tasks'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CreateClientResearchGenerationDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createResearchGenerationTask", null);
__decorate([
    (0, common_1.Post)('enterprise/property/research/generation/auto-match/tasks'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CreateClientResearchAutoMatchDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createResearchAutoMatchTask", null);
__decorate([
    (0, common_1.Post)('enterprise/property/research/generation/auto-match/preview'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CreateClientResearchAutoMatchDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "previewResearchAutoMatch", null);
__decorate([
    (0, common_1.Get)('enterprise/property/research/generation/tasks/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getResearchGenerationTask", null);
__decorate([
    (0, common_1.Get)('enterprise/property/research/generation/drafts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listResearchGenerationDrafts", null);
__decorate([
    (0, common_1.Patch)('enterprise/property/research/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateClientAiDraftDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "patchResearchGenerationDraft", null);
__decorate([
    (0, common_1.Put)('enterprise/property/research/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateClientAiDraftDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateResearchGenerationDraft", null);
__decorate([
    (0, common_1.Post)('enterprise/property/research/generation/approve'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "approveResearchGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprise/property/research/generation/reject'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "rejectResearchGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprise/property/research/generation/drafts/batch-delete'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteResearchGenerationDrafts", null);
__decorate([
    (0, common_1.Delete)('enterprise/property/research/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteResearchGenerationDraft", null);
__decorate([
    (0, common_1.Get)('enterprise/property/product-service/generation/sources'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listProductServiceGenerationSources", null);
__decorate([
    (0, common_1.Post)('enterprise/property/product-service/generation/tasks'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.CreateClientProductServiceGenerationDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createProductServiceGenerationTask", null);
__decorate([
    (0, common_1.Get)('enterprise/property/product-service/generation/tasks/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getProductServiceGenerationTask", null);
__decorate([
    (0, common_1.Get)('enterprise/property/product-service/generation/drafts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listProductServiceGenerationDrafts", null);
__decorate([
    (0, common_1.Patch)('enterprise/property/product-service/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateClientAiDraftDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "patchProductServiceGenerationDraft", null);
__decorate([
    (0, common_1.Put)('enterprise/property/product-service/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.UpdateClientAiDraftDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateProductServiceGenerationDraft", null);
__decorate([
    (0, common_1.Post)('enterprise/property/product-service/generation/drafts/:id/duplicate'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "duplicateProductServiceGenerationDraft", null);
__decorate([
    (0, common_1.Delete)('enterprise/property/product-service/generation/drafts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteProductServiceGenerationDraft", null);
__decorate([
    (0, common_1.Post)('enterprise/property/product-service/generation/approve'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "approveProductServiceGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprise/property/product-service/generation/reject'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.ApproveClientAiDraftsDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "rejectProductServiceGenerationDrafts", null);
__decorate([
    (0, common_1.Get)('enterprise/documents/gaoxin-package'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "getGaoxinDocumentPackage", null);
__decorate([
    (0, common_1.Post)('enterprise/documents/gaoxin-package/adopt'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, dto_1.AdoptClientGaoxinDocumentPackageDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "adoptGaoxinDocumentPackage", null);
__decorate([
    (0, common_1.Get)('enterprise-records/:moduleKey/:tabKey'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('moduleKey')),
    __param(2, (0, common_1.Param)('tabKey')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listEnterpriseRecords", null);
__decorate([
    (0, common_1.Get)('enterprise-records/:moduleKey/:tabKey/:id/file'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('moduleKey')),
    __param(2, (0, common_1.Param)('tabKey')),
    __param(3, (0, common_1.Param)('id')),
    __param(4, (0, common_1.Query)('path')),
    __param(5, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "previewEnterpriseRecordFile", null);
__decorate([
    (0, common_1.Post)('enterprise-media/uploads'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, createEnterpriseMediaUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "uploadEnterpriseMedia", null);
__decorate([
    (0, common_1.Get)('enterprise-media/:type/:id/file'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('type')),
    __param(2, (0, common_1.Param)('id')),
    __param(3, (0, common_1.Query)('path')),
    __param(4, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "previewEnterpriseMediaFile", null);
__decorate([
    (0, common_1.Post)('enterprise-records/:moduleKey/:tabKey'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('moduleKey')),
    __param(2, (0, common_1.Param)('tabKey')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.SaveClientEnterpriseRecordDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createEnterpriseRecord", null);
__decorate([
    (0, common_1.Put)('enterprise-records/:moduleKey/:tabKey/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('moduleKey')),
    __param(2, (0, common_1.Param)('tabKey')),
    __param(3, (0, common_1.Param)('id')),
    __param(4, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, dto_1.SaveClientEnterpriseRecordDto]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateEnterpriseRecord", null);
__decorate([
    (0, common_1.Delete)('enterprise-records/:moduleKey/:tabKey/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('moduleKey')),
    __param(2, (0, common_1.Param)('tabKey')),
    __param(3, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteEnterpriseRecord", null);
__decorate([
    (0, common_1.Delete)('enterprise-records/:moduleKey/:tabKey'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('moduleKey')),
    __param(2, (0, common_1.Param)('tabKey')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "clearEnterpriseRecordsByTab", null);
__decorate([
    (0, common_1.Delete)('enterprise-records/:moduleKey'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('moduleKey')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "clearEnterpriseRecordsByModule", null);
__decorate([
    (0, common_1.Get)('enterprise-media/certificates'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listEnterpriseCertificates", null);
__decorate([
    (0, common_1.Post)('enterprise-media/certificates'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createEnterpriseCertificate", null);
__decorate([
    (0, common_1.Delete)('enterprise-media/certificates/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteEnterpriseCertificate", null);
__decorate([
    (0, common_1.Post)('enterprise-media/certificates/batch-delete'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)('ids')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Array]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "batchDeleteEnterpriseCertificates", null);
__decorate([
    (0, common_1.Get)('enterprise-media/photos'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "listEnterprisePhotos", null);
__decorate([
    (0, common_1.Get)('enterprise-media/photos/stats'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "getEnterprisePhotoStats", null);
__decorate([
    (0, common_1.Post)('enterprise-media/photos'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createEnterprisePhoto", null);
__decorate([
    (0, common_1.Delete)('enterprise-media/photos/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteEnterprisePhoto", null);
__decorate([
    (0, common_1.Get)('enterprise/accounts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "listEnterpriseAccounts", null);
__decorate([
    (0, common_1.Get)('enterprise/accounts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ClientController.prototype, "getEnterpriseAccount", null);
__decorate([
    (0, common_1.Post)('enterprise/accounts'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "createEnterpriseAccount", null);
__decorate([
    (0, common_1.Put)('enterprise/accounts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "updateEnterpriseAccount", null);
__decorate([
    (0, common_1.Delete)('enterprise/accounts/:id'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], ClientController.prototype, "deleteEnterpriseAccount", null);
exports.ClientController = ClientController = __decorate([
    (0, common_1.Controller)('client'),
    (0, require_portal_decorator_1.RequirePortals)('client'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, portal_guard_1.PortalGuard),
    __metadata("design:paramtypes", [client_service_1.ClientService])
], ClientController);
