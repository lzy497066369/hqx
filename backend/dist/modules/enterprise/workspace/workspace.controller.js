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
exports.EnterpriseWorkspaceController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const current_user_decorator_1 = require("../../../common/decorators/current-user.decorator");
const operation_log_decorator_1 = require("../../../common/decorators/operation-log.decorator");
const require_access_decorator_1 = require("../../../common/decorators/require-access.decorator");
const require_portal_decorator_1 = require("../../../common/decorators/require-portal.decorator");
const access_token_guard_1 = require("../../../common/guards/access-token.guard");
const permission_guard_1 = require("../../../common/guards/permission.guard");
const portal_guard_1 = require("../../../common/guards/portal.guard");
const upload_util_1 = require("../../../common/utils/upload.util");
const dto_1 = require("./dto");
const photo_dto_1 = require("./photo.dto");
const workspace_service_1 = require("./workspace.service");
const EMPLOYEE_IMPORT_UPLOAD_AREA = (0, upload_util_1.resolveUploadArea)('enterprise', 'attachment');
function createFinanceAiUploadInterceptorOptions() {
    const allowedExtensions = new Set(['.csv', '.jpg', '.jpeg', '.pdf', '.png', '.xls', '.xlsx']);
    return {
        fileFilter: (_request, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            if (!allowedExtensions.has((0, node_path_1.extname)(uploadFile.originalname ?? '').toLowerCase())) {
                callback(new common_1.BadRequestException('财税 AI 解析支持 PDF、图片、CSV 和 Excel 文件'), false);
                return;
            }
            callback(null, true);
        },
        limits: { fileSize: 30 * 1024 * 1024, files: 10 },
        storage: (0, multer_1.diskStorage)({
            destination: (_request, _file, callback) => callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(EMPLOYEE_IMPORT_UPLOAD_AREA)),
            filename: (_request, file, callback) => callback(null, (0, upload_util_1.createUploadFileName)(file.originalname)),
        }),
    };
}
function createIpRecognitionUploadInterceptorOptions() {
    return {
        fileFilter: (_request, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            if ((0, node_path_1.extname)(uploadFile.originalname ?? '').toLowerCase() !== '.pdf') {
                callback(new common_1.BadRequestException('知识产权识别仅支持 PDF 文件'), false);
                return;
            }
            callback(null, true);
        },
        limits: { fileSize: 20 * 1024 * 1024, files: 20 },
        storage: (0, multer_1.diskStorage)({
            destination: (_request, _file, callback) => callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(EMPLOYEE_IMPORT_UPLOAD_AREA)),
            filename: (_request, file, callback) => callback(null, (0, upload_util_1.createUploadFileName)(file.originalname)),
        }),
    };
}
function createContractRecognitionUploadInterceptorOptions(label = '合同') {
    return {
        fileFilter: (_request, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            if ((0, node_path_1.extname)(uploadFile.originalname ?? '').toLowerCase() !== '.pdf') {
                callback(new common_1.BadRequestException(`${label}识别仅支持 PDF 文件`), false);
                return;
            }
            callback(null, true);
        },
        limits: { fileSize: 20 * 1024 * 1024, files: 10 },
        storage: (0, multer_1.diskStorage)({
            destination: (_request, _file, callback) => callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(EMPLOYEE_IMPORT_UPLOAD_AREA)),
            filename: (_request, file, callback) => callback(null, (0, upload_util_1.createUploadFileName)(file.originalname)),
        }),
    };
}
function createEmployeeImportUploadInterceptorOptions() {
    const allowedExtensions = new Set(['.pdf', '.xls', '.xlsm', '.xlsx']);
    return {
        fileFilter: (_request, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            const extension = (0, node_path_1.extname)(uploadFile.originalname ?? '').toLowerCase();
            if (!allowedExtensions.has(extension)) {
                callback(new common_1.BadRequestException('员工名册仅支持 Excel 或社保 PDF 文件'), false);
                return;
            }
            callback(null, true);
        },
        limits: { fileSize: 20 * 1024 * 1024, files: 1 },
        storage: (0, multer_1.diskStorage)({
            destination: (_request, _file, callback) => callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(EMPLOYEE_IMPORT_UPLOAD_AREA)),
            filename: (_request, file, callback) => callback(null, (0, upload_util_1.createUploadFileName)(file.originalname)),
        }),
    };
}
function createEmployeeAttachmentUploadInterceptorOptions() {
    return {
        fileFilter: (_request, file, callback) => {
            const uploadFile = (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            if (!(0, upload_util_1.isUploadExtensionAllowed)(EMPLOYEE_IMPORT_UPLOAD_AREA, uploadFile.originalname ?? '')) {
                callback(new common_1.BadRequestException('员工附件格式不受支持'), false);
                return;
            }
            callback(null, true);
        },
        limits: { fileSize: 20 * 1024 * 1024, files: 1 },
        storage: (0, multer_1.diskStorage)({
            destination: (request, _file, callback) => {
                const enterpriseId = String(request.params?.enterpriseId ?? '').trim();
                if (!/^\d+$/u.test(enterpriseId)) {
                    callback(new common_1.BadRequestException('企业参数无效'), '');
                    return;
                }
                const directory = (0, node_path_1.join)((0, upload_util_1.ensureUploadAreaDirectory)(EMPLOYEE_IMPORT_UPLOAD_AREA), enterpriseId);
                (0, node_fs_1.mkdirSync)(directory, { recursive: true });
                callback(null, directory);
            },
            filename: (_request, file, callback) => callback(null, (0, upload_util_1.createUploadFileName)(file.originalname)),
        }),
    };
}
function createMaterialTemplateUploadInterceptorOptions() {
    return {
        fileFilter: (_request, file, callback) => {
            (0, upload_util_1.normalizeUploadFileOriginalName)(file);
            callback(null, true);
        },
        limits: { fileSize: 20 * 1024 * 1024, files: 1 },
        storage: (0, multer_1.diskStorage)({
            destination: (_request, _file, callback) => callback(null, (0, upload_util_1.ensureUploadAreaDirectory)(EMPLOYEE_IMPORT_UPLOAD_AREA)),
            filename: (_request, file, callback) => callback(null, (0, upload_util_1.createUploadFileName)(file.originalname)),
        }),
    };
}
let EnterpriseWorkspaceController = class EnterpriseWorkspaceController {
    constructor(enterpriseWorkspaceService) {
        this.enterpriseWorkspaceService = enterpriseWorkspaceService;
    }
    getOverview(currentUser) {
        return this.enterpriseWorkspaceService.getOverview(currentUser);
    }
    getMaterialLedger(currentUser, query) {
        return this.enterpriseWorkspaceService.getMaterialLedger(query, currentUser);
    }
    getMaterialTemplates() {
        return this.enterpriseWorkspaceService.getMaterialTemplates();
    }
    async downloadMaterialTemplate(templateId, response) {
        await this.enterpriseWorkspaceService.downloadMaterialTemplate(templateId, response);
    }
    getEnterpriseMaterials(user, enterpriseId) {
        return this.enterpriseWorkspaceService.getEnterpriseMaterials(enterpriseId, user);
    }
    async previewEnterpriseMaterial(user, enterpriseId, materialId, response) {
        await this.enterpriseWorkspaceService.previewEnterpriseMaterial(enterpriseId, materialId, user, response);
    }
    getEnterpriseMaterialErrors(user, enterpriseId, materialId) {
        return this.enterpriseWorkspaceService.getEnterpriseMaterialErrors(enterpriseId, materialId, user);
    }
    async previewEnterpriseAttachment(user, enterpriseId, attachmentType, recordId, filePath, response) {
        await this.enterpriseWorkspaceService.previewEnterpriseAttachment(enterpriseId, attachmentType, recordId, filePath, user, response);
    }
    uploadEnterpriseMaterial(user, enterpriseId, templateId, file) {
        if (!file)
            throw new common_1.BadRequestException('file upload failed');
        return this.enterpriseWorkspaceService.uploadEnterpriseMaterial(enterpriseId, templateId, file, user);
    }
    listDeclarationLedger(currentUser, query) {
        return this.enterpriseWorkspaceService.listDeclarationLedger(query, currentUser);
    }
    getSummary(currentUser, enterpriseId) {
        return this.enterpriseWorkspaceService.getSummary(enterpriseId, currentUser);
    }
    getEvidenceChain(currentUser, enterpriseId) {
        return this.enterpriseWorkspaceService.getEvidenceChain(enterpriseId, currentUser);
    }
    listTodos(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listTodos(enterpriseId, user);
    }
    listDeclarations(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listDeclarations(enterpriseId, user);
    }
    getDeclarationDetail(user, enterpriseId, declarationId) {
        return this.enterpriseWorkspaceService.getDeclarationDetail(enterpriseId, declarationId, user);
    }
    listCandidateProjects(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listCandidateProjects(enterpriseId, user);
    }
    createDeclarationDraft(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createDeclarationDraft(enterpriseId, body, user);
    }
    submitDeclarationForReview(user, enterpriseId, declarationId) {
        return this.enterpriseWorkspaceService.submitDeclarationForReview(enterpriseId, declarationId, user);
    }
    getProfile(currentUser, enterpriseId) {
        return this.enterpriseWorkspaceService.getProfile(enterpriseId, currentUser);
    }
    reviewDeclaration(user, enterpriseId, declarationId, body) {
        return this.enterpriseWorkspaceService.reviewDeclaration(enterpriseId, declarationId, body, user);
    }
    updateProfile(currentUser, enterpriseId, body) {
        return this.enterpriseWorkspaceService.updateProfile(enterpriseId, body, currentUser);
    }
    getBasicProfile(currentUser, enterpriseId) {
        return this.enterpriseWorkspaceService.getBasicProfile(enterpriseId, currentUser);
    }
    updateBasicProfile(currentUser, enterpriseId, body) {
        return this.enterpriseWorkspaceService.updateBasicProfile(enterpriseId, body, currentUser);
    }
    listContacts(currentUser, enterpriseId) {
        return this.enterpriseWorkspaceService.listContacts(enterpriseId, currentUser);
    }
    createContact(currentUser, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createContact(enterpriseId, body, currentUser);
    }
    updateContact(currentUser, enterpriseId, contactId, body) {
        return this.enterpriseWorkspaceService.updateContact(enterpriseId, contactId, body, currentUser);
    }
    removeContact(currentUser, enterpriseId, contactId) {
        return this.enterpriseWorkspaceService.removeContact(enterpriseId, contactId, currentUser);
    }
    listFinancialRecords(currentUser, enterpriseId, includeDeleted) {
        return this.enterpriseWorkspaceService.listFinancialRecords(enterpriseId, currentUser, includeDeleted === 'true');
    }
    listTaxAudits(currentUser, enterpriseId, includeDeleted) {
        return this.enterpriseWorkspaceService.listTaxAudits(enterpriseId, currentUser, includeDeleted === 'true');
    }
    uploadFinanceAiParseFiles(user, enterpriseId, files) {
        if (!files?.length)
            throw new common_1.BadRequestException('请上传至少一个财税文件');
        return this.enterpriseWorkspaceService.uploadFinanceAiParseFiles(enterpriseId, user, files);
    }
    listFinanceAiParseDrafts(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listFinanceAiParseDrafts(enterpriseId, user);
    }
    approveFinanceAiParseDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.approveFinanceAiParseDrafts(enterpriseId, user, body.ids ?? []);
    }
    updateFinanceAiParseDraft(user, enterpriseId, draftId, body) {
        return this.enterpriseWorkspaceService.updateFinanceAiParseDraft(enterpriseId, draftId, body, user);
    }
    rejectFinanceAiParseDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.rejectFinanceAiParseDrafts(enterpriseId, user, body.ids ?? []);
    }
    retryFinanceAiParseDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.retryFinanceAiParseDrafts(enterpriseId, user, body.ids ?? []);
    }
    removeFinanceAiParseDraft(user, enterpriseId, draftId) {
        return this.enterpriseWorkspaceService.removeFinanceAiParseDraft(enterpriseId, draftId, user);
    }
    listEmployees(user, enterpriseId, query) {
        return this.enterpriseWorkspaceService.listEmployees(enterpriseId, user, query);
    }
    downloadEmployeeImportTemplate(user, enterpriseId, response) {
        return this.enterpriseWorkspaceService.downloadEmployeeImportTemplate(enterpriseId, user, response);
    }
    exportEmployees(user, enterpriseId, response) {
        return this.enterpriseWorkspaceService.exportEmployees(enterpriseId, user, response);
    }
    previewEmployeeImport(user, enterpriseId, files) {
        const file = files?.[0];
        if (!file) {
            throw new common_1.BadRequestException('未收到员工名册文件，请重新选择 Excel 或社保 PDF 文件上传');
        }
        return this.enterpriseWorkspaceService.previewEmployeeImport(enterpriseId, file, user);
    }
    confirmEmployeeImport(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.confirmEmployeeImport(enterpriseId, body, user);
    }
    uploadEmployeeAttachment(user, enterpriseId, file) {
        return this.enterpriseWorkspaceService.uploadEmployeeAttachment(enterpriseId, file, user);
    }
    uploadArchiveAttachment(user, enterpriseId, file) {
        return this.enterpriseWorkspaceService.uploadEmployeeAttachment(enterpriseId, file, user);
    }
    uploadContractRecognitionPdfs(user, enterpriseId, files) {
        if (!files?.length)
            throw new common_1.BadRequestException('请至少上传一个合同 PDF 文件');
        return this.enterpriseWorkspaceService.uploadContractRecognitionPdfs(enterpriseId, user, files);
    }
    listContractRecognitionDrafts(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listContractRecognitionDrafts(enterpriseId, user);
    }
    approveContractRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.approveContractRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    updateContractRecognitionDraft(user, enterpriseId, draftId, body) {
        return this.enterpriseWorkspaceService.updateContractRecognitionDraft(enterpriseId, draftId, body, user);
    }
    rejectContractRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.rejectContractRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    retryContractRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.retryContractRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    removeContractRecognitionDraft(user, enterpriseId, draftId) {
        return this.enterpriseWorkspaceService.removeContractRecognitionDraft(enterpriseId, draftId, user);
    }
    uploadInvoiceRecognitionPdfs(user, enterpriseId, files) {
        if (!files?.length)
            throw new common_1.BadRequestException('请至少上传一个发票 PDF 文件');
        return this.enterpriseWorkspaceService.uploadInvoiceRecognitionPdfs(enterpriseId, user, files);
    }
    listInvoiceRecognitionDrafts(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listInvoiceRecognitionDrafts(enterpriseId, user);
    }
    approveInvoiceRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.approveInvoiceRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    updateInvoiceRecognitionDraft(user, enterpriseId, draftId, body) {
        return this.enterpriseWorkspaceService.updateInvoiceRecognitionDraft(enterpriseId, draftId, body, user);
    }
    rejectInvoiceRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.rejectInvoiceRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    retryInvoiceRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.retryInvoiceRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    removeInvoiceRecognitionDraft(user, enterpriseId, draftId) {
        return this.enterpriseWorkspaceService.removeInvoiceRecognitionDraft(enterpriseId, draftId, user);
    }
    createEmployee(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createEmployee(enterpriseId, body, user);
    }
    updateEmployee(user, enterpriseId, employeeId, body) {
        return this.enterpriseWorkspaceService.updateEmployee(enterpriseId, employeeId, body, user);
    }
    removeEmployee(user, enterpriseId, employeeId) {
        return this.enterpriseWorkspaceService.removeEmployee(enterpriseId, employeeId, user);
    }
    listIntellectualProperties(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listIntellectualProperties(enterpriseId, user);
    }
    uploadIpRecognitionPdfs(user, enterpriseId, files) {
        if (!files?.length)
            throw new common_1.BadRequestException('请至少上传一个 PDF 文件');
        return this.enterpriseWorkspaceService.uploadIpRecognitionPdfs(enterpriseId, user, files);
    }
    listIpRecognitionDrafts(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listIpRecognitionDrafts(enterpriseId, user);
    }
    listAiTasks(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listAiTasks(enterpriseId, user);
    }
    removeAiTask(user, enterpriseId, taskId) {
        return this.enterpriseWorkspaceService.removeAiTask(enterpriseId, taskId, user);
    }
    approveIpRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.approveIpRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    updateIpRecognitionDraft(user, enterpriseId, draftId, body) {
        return this.enterpriseWorkspaceService.updateIpRecognitionDraft(enterpriseId, draftId, body, user);
    }
    rejectIpRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.rejectIpRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    retryIpRecognitionDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.retryIpRecognitionDrafts(enterpriseId, user, body.ids ?? []);
    }
    removeIpRecognitionDraft(user, enterpriseId, draftId) {
        return this.enterpriseWorkspaceService.removeIpRecognitionDraft(enterpriseId, draftId, user);
    }
    createTransformationGenerationTask(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createTransformationGenerationTask(enterpriseId, user, body);
    }
    listTransformationGenerationDrafts(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listTransformationGenerationDrafts(enterpriseId, user);
    }
    approveTransformationGenerationDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.approveTransformationGenerationDrafts(enterpriseId, user, body.ids ?? []);
    }
    createResearchAutoMatchTask(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createResearchAutoMatchTask(enterpriseId, user, body);
    }
    listResearchGenerationDrafts(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listResearchGenerationDrafts(enterpriseId, user);
    }
    approveResearchGenerationDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.approveResearchGenerationDrafts(enterpriseId, user, body.ids ?? []);
    }
    deleteResearchGenerationDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.deleteResearchGenerationDrafts(enterpriseId, user, body.ids);
    }
    createProductServiceGenerationTask(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createProductServiceGenerationTask(enterpriseId, user, body);
    }
    listProductServiceGenerationDrafts(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listProductServiceGenerationDrafts(enterpriseId, user);
    }
    approveProductServiceGenerationDrafts(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.approveProductServiceGenerationDrafts(enterpriseId, user, body.ids ?? []);
    }
    createIntellectualProperty(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createIntellectualProperty(enterpriseId, body, user);
    }
    clearPropertyResearchData(user, enterpriseId) {
        return this.enterpriseWorkspaceService.clearPropertyResearchData(enterpriseId, user);
    }
    async previewIntellectualPropertySourceFile(user, enterpriseId, propertyId, response) {
        await this.enterpriseWorkspaceService.previewIntellectualPropertySourceFile(enterpriseId, propertyId, user, response);
    }
    updateIntellectualProperty(user, enterpriseId, propertyId, body) {
        return this.enterpriseWorkspaceService.updateIntellectualProperty(enterpriseId, propertyId, body, user);
    }
    removeIntellectualProperty(user, enterpriseId, propertyId) {
        return this.enterpriseWorkspaceService.removeIntellectualProperty(enterpriseId, propertyId, user);
    }
    listResearchProjects(user, enterpriseId) { return this.enterpriseWorkspaceService.listResearchProjects(enterpriseId, user); }
    createResearchProject(user, enterpriseId, body) { return this.enterpriseWorkspaceService.createResearchProject(enterpriseId, body, user); }
    updateResearchProject(user, enterpriseId, propertyId, body) { return this.enterpriseWorkspaceService.updateResearchProject(enterpriseId, propertyId, body, user); }
    removeResearchProject(user, enterpriseId, propertyId) { return this.enterpriseWorkspaceService.removeResearchProject(enterpriseId, propertyId, user); }
    listProductServices(user, enterpriseId) { return this.enterpriseWorkspaceService.listProductServices(enterpriseId, user); }
    createProductService(user, enterpriseId, body) { return this.enterpriseWorkspaceService.createProductService(enterpriseId, body, user); }
    updateProductService(user, enterpriseId, propertyId, body) { return this.enterpriseWorkspaceService.updateProductService(enterpriseId, propertyId, body, user); }
    removeProductService(user, enterpriseId, propertyId) { return this.enterpriseWorkspaceService.removeProductService(enterpriseId, propertyId, user); }
    listTransformations(user, enterpriseId) { return this.enterpriseWorkspaceService.listTransformations(enterpriseId, user); }
    createTransformation(user, enterpriseId, body) { return this.enterpriseWorkspaceService.createTransformation(enterpriseId, body, user); }
    updateTransformation(user, enterpriseId, propertyId, body) { return this.enterpriseWorkspaceService.updateTransformation(enterpriseId, propertyId, body, user); }
    removeTransformation(user, enterpriseId, propertyId) { return this.enterpriseWorkspaceService.removeTransformation(enterpriseId, propertyId, user); }
    listArchiveRecords(user, enterpriseId) { return this.enterpriseWorkspaceService.listArchiveRecords(enterpriseId, user); }
    createContract(user, enterpriseId, body) { return this.enterpriseWorkspaceService.createContract(enterpriseId, body, user); }
    updateContract(user, enterpriseId, recordId, body) { return this.enterpriseWorkspaceService.updateContract(enterpriseId, recordId, body, user); }
    removeContract(user, enterpriseId, recordId) { return this.enterpriseWorkspaceService.removeContract(enterpriseId, recordId, user); }
    createInvoice(user, enterpriseId, body) { return this.enterpriseWorkspaceService.createInvoice(enterpriseId, body, user); }
    updateInvoice(user, enterpriseId, recordId, body) { return this.enterpriseWorkspaceService.updateInvoice(enterpriseId, recordId, body, user); }
    removeInvoice(user, enterpriseId, recordId) { return this.enterpriseWorkspaceService.removeInvoice(enterpriseId, recordId, user); }
    createDocument(user, enterpriseId, body) { return this.enterpriseWorkspaceService.createDocument(enterpriseId, body, user); }
    updateDocument(user, enterpriseId, recordId, body) { return this.enterpriseWorkspaceService.updateDocument(enterpriseId, recordId, body, user); }
    removeDocument(user, enterpriseId, recordId) { return this.enterpriseWorkspaceService.removeDocument(enterpriseId, recordId, user); }
    getGaoxinDocumentPackage(user, enterpriseId) { return this.enterpriseWorkspaceService.getGaoxinDocumentPackage(enterpriseId, user); }
    adoptGaoxinDocumentPackage(user, enterpriseId, body) { return this.enterpriseWorkspaceService.adoptGaoxinDocumentPackage(enterpriseId, body.keys, user); }
    createCertificate(user, enterpriseId, body) { return this.enterpriseWorkspaceService.createCertificate(enterpriseId, body, user); }
    updateCertificate(user, enterpriseId, recordId, body) { return this.enterpriseWorkspaceService.updateCertificate(enterpriseId, recordId, body, user); }
    removeCertificate(user, enterpriseId, recordId) { return this.enterpriseWorkspaceService.removeCertificate(enterpriseId, recordId, user); }
    removeCertificates(user, enterpriseId, body) { return this.enterpriseWorkspaceService.removeCertificates(enterpriseId, body.ids, user); }
    createAccount(user, enterpriseId, body) { return this.enterpriseWorkspaceService.createAccount(enterpriseId, body, user); }
    updateAccount(user, enterpriseId, recordId, body) { return this.enterpriseWorkspaceService.updateAccount(enterpriseId, recordId, body, user); }
    removeAccount(user, enterpriseId, recordId) { return this.enterpriseWorkspaceService.removeAccount(enterpriseId, recordId, user); }
    listPhotos(user, enterpriseId) {
        return this.enterpriseWorkspaceService.listPhotos(enterpriseId, user);
    }
    createPhoto(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createPhoto(enterpriseId, body, user);
    }
    updatePhoto(user, enterpriseId, photoId, body) {
        return this.enterpriseWorkspaceService.updatePhoto(enterpriseId, photoId, body, user);
    }
    removePhoto(user, enterpriseId, photoId) {
        return this.enterpriseWorkspaceService.removePhoto(enterpriseId, photoId, user);
    }
    createFinancialRecord(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createFinancialRecord(enterpriseId, body, user);
    }
    updateFinancialRecord(user, enterpriseId, recordId, body) {
        return this.enterpriseWorkspaceService.updateFinancialRecord(enterpriseId, recordId, body, user);
    }
    removeFinancialRecord(user, enterpriseId, recordId) {
        return this.enterpriseWorkspaceService.removeFinancialRecord(enterpriseId, recordId, user);
    }
    restoreFinancialRecord(user, enterpriseId, recordId) {
        return this.enterpriseWorkspaceService.restoreFinancialRecord(enterpriseId, recordId, user);
    }
    createTaxAudit(user, enterpriseId, body) {
        return this.enterpriseWorkspaceService.createTaxAudit(enterpriseId, body, user);
    }
    updateTaxAudit(user, enterpriseId, recordId, body) {
        return this.enterpriseWorkspaceService.updateTaxAudit(enterpriseId, recordId, body, user);
    }
    removeTaxAudit(user, enterpriseId, recordId) {
        return this.enterpriseWorkspaceService.removeTaxAudit(enterpriseId, recordId, user);
    }
    restoreTaxAudit(user, enterpriseId, recordId) {
        return this.enterpriseWorkspaceService.restoreTaxAudit(enterpriseId, recordId, user);
    }
};
exports.EnterpriseWorkspaceController = EnterpriseWorkspaceController;
__decorate([
    (0, common_1.Get)('overview'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getOverview", null);
__decorate([
    (0, common_1.Get)('materials'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getMaterialLedger", null);
__decorate([
    (0, common_1.Get)('material-templates'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getMaterialTemplates", null);
__decorate([
    (0, common_1.Get)('material-templates/:templateId/download'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, common_1.Param)('templateId')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseWorkspaceController.prototype, "downloadMaterialTemplate", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/materials'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getEnterpriseMaterials", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/materials/:materialId/preview'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('materialId')),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseWorkspaceController.prototype, "previewEnterpriseMaterial", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/materials/:materialId/errors'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('materialId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getEnterpriseMaterialErrors", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/attachments/:attachmentType/:recordId/preview'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('attachmentType')),
    __param(3, (0, common_1.Param)('recordId')),
    __param(4, (0, common_1.Query)('path')),
    __param(5, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseWorkspaceController.prototype, "previewEnterpriseAttachment", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/materials/upload'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', createMaterialTemplateUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)('templateId')),
    __param(3, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "uploadEnterpriseMaterial", null);
__decorate([
    (0, common_1.Get)('declarations'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listDeclarationLedger", null);
__decorate([
    (0, common_1.Get)('enterprises/:id/summary'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getSummary", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/evidence-chain'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getEvidenceChain", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/todos'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listTodos", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/declarations'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listDeclarations", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/declarations/:declarationId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('declarationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getDeclarationDetail", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/candidate-projects'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listCandidateProjects", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/declarations'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceDeclarationDraftDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createDeclarationDraft", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/declarations/:declarationId/submit'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('declarationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "submitDeclarationForReview", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/profile'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/declarations/:declarationId/review'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业工作台-申报审核', action: '处理企业申报审核' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('declarationId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceDeclarationReviewDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "reviewDeclaration", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/profile'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateProfile", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/basic-profile'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getBasicProfile", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/basic-profile'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceBasicProfileDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateBasicProfile", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/contacts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listContacts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/contacts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceContactDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createContact", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/contacts/:contactId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('contactId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceContactDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateContact", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/contacts/:contactId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('contactId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeContact", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/finance/financial'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Query)('includeDeleted')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listFinancialRecords", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/finance/tax-audits'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Query)('includeDeleted')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listTaxAudits", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/finance/ai-parse/uploads'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, createFinanceAiUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "uploadFinanceAiParseFiles", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/finance/ai-parse/drafts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listFinanceAiParseDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/finance/ai-parse/approve'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "approveFinanceAiParseDrafts", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/finance/ai-parse/drafts/:draftId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('draftId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateFinanceAiParseDraft", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/finance/ai-parse/reject'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "rejectFinanceAiParseDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/finance/ai-parse/retry'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "retryFinanceAiParseDrafts", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/finance/ai-parse/drafts/:draftId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('draftId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeFinanceAiParseDraft", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/employees'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listEmployees", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/employees/template'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "downloadEmployeeImportTemplate", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/employees/export'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "exportEmployees", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/employees/import/preview'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('file', 1, createEmployeeImportUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "previewEmployeeImport", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/employees/import/confirm'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业工作台-员工', action: '确认导入员工名册' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "confirmEmployeeImport", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/employees/attachments'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', createEmployeeAttachmentUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "uploadEmployeeAttachment", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-attachments'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', createEmployeeAttachmentUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "uploadArchiveAttachment", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/contracts/recognition/uploads'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, createContractRecognitionUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "uploadContractRecognitionPdfs", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/archive-records/contracts/recognition/drafts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listContractRecognitionDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/contracts/recognition/approve'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "approveContractRecognitionDrafts", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/archive-records/contracts/recognition/drafts/:draftId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('draftId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateContractRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/contracts/recognition/reject'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "rejectContractRecognitionDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/contracts/recognition/retry'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "retryContractRecognitionDrafts", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/archive-records/contracts/recognition/drafts/:draftId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('draftId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeContractRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/invoices/recognition/uploads'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, createContractRecognitionUploadInterceptorOptions('发票'))),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "uploadInvoiceRecognitionPdfs", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/archive-records/invoices/recognition/drafts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listInvoiceRecognitionDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/invoices/recognition/approve'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "approveInvoiceRecognitionDrafts", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/archive-records/invoices/recognition/drafts/:draftId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('draftId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateInvoiceRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/invoices/recognition/reject'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "rejectInvoiceRecognitionDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/invoices/recognition/retry'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "retryInvoiceRecognitionDrafts", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/archive-records/invoices/recognition/drafts/:draftId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('draftId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeInvoiceRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/employees'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业工作台-员工', action: '新增员工' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceEmployeeDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createEmployee", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/employees/:employeeId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业工作台-员工', action: '编辑员工' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('employeeId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceEmployeeDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateEmployee", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/employees/:employeeId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业工作台-员工', action: '删除员工' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('employeeId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeEmployee", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/intellectual-properties'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listIntellectualProperties", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/ip-recognition/uploads'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 20, createIpRecognitionUploadInterceptorOptions())),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "uploadIpRecognitionPdfs", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/ip-recognition/drafts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listIpRecognitionDrafts", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/ai-tasks'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listAiTasks", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/ai-tasks/:taskId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    (0, operation_log_decorator_1.OperationLog)({ module: '企业工作台-AI任务', action: '删除失败任务' }),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('taskId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeAiTask", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/ip-recognition/approve'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "approveIpRecognitionDrafts", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/properties/ip-recognition/drafts/:draftId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('draftId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateIpRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/ip-recognition/reject'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "rejectIpRecognitionDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/ip-recognition/retry'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "retryIpRecognitionDrafts", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/properties/ip-recognition/drafts/:draftId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('draftId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeIpRecognitionDraft", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/transformations/generation/tasks'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createTransformationGenerationTask", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/transformations/generation/drafts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listTransformationGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/transformations/generation/approve'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "approveTransformationGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/research/generation/auto-match/tasks'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createResearchAutoMatchTask", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/research/generation/drafts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listResearchGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/research/generation/approve'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "approveResearchGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/research/generation/drafts/batch-delete'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceBatchDeleteDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "deleteResearchGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/product-services/generation/tasks'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createProductServiceGenerationTask", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/product-services/generation/drafts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listProductServiceGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/product-services/generation/approve'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "approveProductServiceGenerationDrafts", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/intellectual-properties'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceIntellectualPropertyDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createIntellectualProperty", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/clear-all'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "clearPropertyResearchData", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/intellectual-properties/:propertyId/source-file'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __param(3, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", Promise)
], EnterpriseWorkspaceController.prototype, "previewIntellectualPropertySourceFile", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/properties/intellectual-properties/:propertyId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceIntellectualPropertyDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateIntellectualProperty", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/properties/intellectual-properties/:propertyId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeIntellectualProperty", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/research-projects'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listResearchProjects", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/research-projects'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceResearchProjectDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createResearchProject", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/properties/research-projects/:propertyId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceResearchProjectDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateResearchProject", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/properties/research-projects/:propertyId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeResearchProject", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/product-services'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listProductServices", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/product-services'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceProductServiceDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createProductService", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/properties/product-services/:propertyId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceProductServiceDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateProductService", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/properties/product-services/:propertyId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeProductService", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/properties/transformations'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listTransformations", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/properties/transformations'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceTransformationDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createTransformation", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/properties/transformations/:propertyId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceTransformationDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateTransformation", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/properties/transformations/:propertyId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('propertyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeTransformation", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/archive-records'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listArchiveRecords", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/contracts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceContractDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createContract", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/archive-records/contracts/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceContractDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateContract", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/archive-records/contracts/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeContract", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/invoices'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceInvoiceDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createInvoice", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/archive-records/invoices/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceInvoiceDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateInvoice", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/archive-records/invoices/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeInvoice", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/documents'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceDocumentDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createDocument", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/archive-records/documents/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceDocumentDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateDocument", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/archive-records/documents/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeDocument", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/archive-records/documents/gaoxin-package'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "getGaoxinDocumentPackage", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/documents/gaoxin-package/adopt'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceAdoptGaoxinDocumentPackageDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "adoptGaoxinDocumentPackage", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/certificates'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceCertificateDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createCertificate", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/archive-records/certificates/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceCertificateDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateCertificate", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/archive-records/certificates/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeCertificate", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/certificates/batch-delete'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceBatchDeleteDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeCertificates", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/archive-records/accounts'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceAccountDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createAccount", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/archive-records/accounts/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceAccountDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateAccount", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/archive-records/accounts/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeAccount", null);
__decorate([
    (0, common_1.Get)('enterprises/:enterpriseId/photos'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:List'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "listPhotos", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/photos'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, photo_dto_1.EnterpriseWorkspacePhotoDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createPhoto", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/photos/:photoId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('photoId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, photo_dto_1.EnterpriseWorkspacePhotoDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updatePhoto", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/photos/:photoId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('photoId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removePhoto", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/finance/financial'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceFinancialRecordDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createFinancialRecord", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/finance/financial/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceFinancialRecordDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateFinancialRecord", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/finance/financial/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeFinancialRecord", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/finance/financial/:recordId/restore'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "restoreFinancialRecord", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/finance/tax-audits'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, dto_1.EnterpriseWorkspaceTaxAuditDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "createTaxAudit", null);
__decorate([
    (0, common_1.Put)('enterprises/:enterpriseId/finance/tax-audits/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, dto_1.EnterpriseWorkspaceTaxAuditDto]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "updateTaxAudit", null);
__decorate([
    (0, common_1.Delete)('enterprises/:enterpriseId/finance/tax-audits/:recordId'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "removeTaxAudit", null);
__decorate([
    (0, common_1.Post)('enterprises/:enterpriseId/finance/tax-audits/:recordId/restore'),
    (0, require_access_decorator_1.RequirePermissions)('Enterprise:Profile:Edit'),
    __param(0, (0, current_user_decorator_1.CurrentUserInfo)()),
    __param(1, (0, common_1.Param)('enterpriseId')),
    __param(2, (0, common_1.Param)('recordId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], EnterpriseWorkspaceController.prototype, "restoreTaxAudit", null);
exports.EnterpriseWorkspaceController = EnterpriseWorkspaceController = __decorate([
    (0, common_1.Controller)('enterprise-workspace'),
    (0, require_portal_decorator_1.RequirePortals)('admin'),
    (0, common_1.UseGuards)(access_token_guard_1.AccessTokenGuard, portal_guard_1.PortalGuard, permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [workspace_service_1.EnterpriseWorkspaceService])
], EnterpriseWorkspaceController);
