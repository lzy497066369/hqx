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
exports.CrmSyncService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const node_crypto_1 = require("node:crypto");
const typeorm_2 = require("typeorm");
const client_declaration_entity_1 = require("../../infrastructure/database/entities/client-declaration.entity");
const crm_contract_sync_record_entity_1 = require("../../infrastructure/database/entities/crm-contract-sync-record.entity");
const crm_execution_order_sync_record_entity_1 = require("../../infrastructure/database/entities/crm-execution-order-sync-record.entity");
const crm_sync_attempt_log_entity_1 = require("../../infrastructure/database/entities/crm-sync-attempt-log.entity");
const declaration_scheme_entity_1 = require("../../infrastructure/database/entities/declaration-scheme.entity");
const policy_project_entity_1 = require("../../infrastructure/database/entities/policy-project.entity");
const import_service_1 = require("../enterprise/import/import.service");
const crm_sync_name_parser_1 = require("./crm-sync-name-parser");
let CrmSyncService = class CrmSyncService {
    constructor(declarationRepo, contractRepo, executionOrderRepo, attemptLogRepo, declarationSchemeRepo, policyProjectRepo, configService, enterpriseImportService) {
        this.declarationRepo = declarationRepo;
        this.contractRepo = contractRepo;
        this.executionOrderRepo = executionOrderRepo;
        this.attemptLogRepo = attemptLogRepo;
        this.declarationSchemeRepo = declarationSchemeRepo;
        this.policyProjectRepo = policyProjectRepo;
        this.configService = configService;
        this.enterpriseImportService = enterpriseImportService;
    }
    assertExternalToken(token) {
        const configuredToken = this.configService.get('CRM_SYNC_TOKEN')?.trim();
        if (!configuredToken) {
            throw new common_1.InternalServerErrorException('缺少环境变量 CRM_SYNC_TOKEN');
        }
        if (!token || !this.isTokenEqual(token.trim(), configuredToken)) {
            throw new common_1.UnauthorizedException('CRM 接口令牌无效');
        }
    }
    async receiveContract(input) {
        const sourceRequestId = this.normalizeRequired(input.sourceRequestId, 'sourceRequestId 不能为空');
        const existing = await this.contractRepo.findOne({ where: { sourceRequestId } });
        if (existing) {
            return this.toContractItem(existing, true);
        }
        let saved;
        try {
            saved = await this.contractRepo.save(this.contractRepo.create({
                accountManagerName: this.toNullable(input.accountManagerName),
                companyName: this.normalizeRequired(input.companyName, 'companyName 不能为空'),
                contractName: this.toNullable(input.contractName),
                contractNo: this.toNullable(input.contractNo),
                customerContractNo: this.toNullable(input.customerContractNo),
                enterpriseId: null,
                enterpriseName: null,
                eventType: this.normalizeEventType(input.eventType),
                failureReason: null,
                importResultJson: null,
                lastProcessedAt: null,
                payloadJson: JSON.stringify(input),
                processStatus: 'received',
                retryCount: 0,
                sequenceNo: this.toNullable(input.sequenceNo),
                sourceRecordId: this.toNullable(input.sourceRecordId),
                sourceRequestId,
                sourceUpdatedAt: this.toNullableDate(input.sourceUpdatedAt),
                sourceVersion: this.toNullable(input.sourceVersion),
                vendorName: this.toNullable(input.vendorName),
            }));
        }
        catch (error) {
            const concurrentRecord = await this.findContractAfterDuplicate(error, sourceRequestId);
            if (concurrentRecord)
                return this.toContractItem(concurrentRecord, true);
            throw error;
        }
        return this.processContract(saved, 'crm', 'automatic');
    }
    async receiveExecutionOrder(input) {
        const sourceRequestId = this.normalizeRequired(input.sourceRequestId, 'sourceRequestId 不能为空');
        const existing = await this.executionOrderRepo.findOne({ where: { sourceRequestId } });
        if (existing) {
            return this.toExecutionOrderItem(existing, true);
        }
        let saved;
        try {
            saved = await this.executionOrderRepo.save(this.executionOrderRepo.create({
                accountManagerName: this.toNullable(input.accountManagerName),
                companyName: this.normalizeRequired(input.companyName, 'companyName 不能为空'),
                contractNo: this.toNullable(input.contractNo),
                contractReviewStatus: this.toNullable(input.contractReviewStatus),
                declarationIdsJson: null,
                enterpriseId: null,
                enterpriseName: null,
                eventType: this.normalizeEventType(input.eventType),
                executionDepartment: this.toNullable(input.executionDepartment),
                executionOrderName: this.normalizeRequired(input.executionOrderName, 'executionOrderName 不能为空'),
                failureReason: null,
                intellectualPropertyCount: null,
                isCarriedForward: this.toNullable(input.isCarriedForward),
                lastProcessedAt: null,
                orderNo: this.normalizeRequired(input.orderNo, 'orderNo 不能为空'),
                payloadJson: JSON.stringify(input),
                processStatus: 'received',
                productManagerName: this.toNullable(input.productManagerName),
                recognizedProjectCodes: null,
                retryCount: 0,
                sourceRecordId: this.toNullable(input.sourceRecordId),
                sourceRequestId,
                sourceUpdatedAt: this.toNullableDate(input.sourceUpdatedAt),
                sourceVersion: this.toNullable(input.sourceVersion),
            }));
        }
        catch (error) {
            const concurrentRecord = await this.findExecutionOrderAfterDuplicate(error, sourceRequestId);
            if (concurrentRecord)
                return this.toExecutionOrderItem(concurrentRecord, true);
            throw error;
        }
        return this.processExecutionOrder(saved, 'crm', 'automatic');
    }
    async listContracts(query) {
        const rows = await this.contractRepo.find({
            order: { updatedAt: 'DESC', id: 'DESC' },
        });
        const keyword = this.getQueryValue(query.keyword)?.trim().toLowerCase();
        const processStatus = this.getQueryValue(query.processStatus)?.trim();
        const filtered = rows.filter((row) => {
            if (processStatus && row.processStatus !== processStatus)
                return false;
            if (!keyword)
                return true;
            return [row.companyName, row.contractNo, row.contractName, row.accountManagerName]
                .filter((value) => Boolean(value))
                .some((value) => value.toLowerCase().includes(keyword));
        });
        return this.paginate(filtered, query, (row) => this.toContractItem(row));
    }
    async listExecutionOrders(query) {
        const rows = await this.executionOrderRepo.find({
            order: { updatedAt: 'DESC', id: 'DESC' },
        });
        const keyword = this.getQueryValue(query.keyword)?.trim().toLowerCase();
        const processStatus = this.getQueryValue(query.processStatus)?.trim();
        const projectCode = this.getQueryValue(query.projectCode)?.trim();
        const filtered = rows.filter((row) => {
            if (processStatus && row.processStatus !== processStatus)
                return false;
            if (projectCode && !this.parseProjectCodes(row.recognizedProjectCodes).includes(projectCode))
                return false;
            if (!keyword)
                return true;
            return [row.companyName, row.contractNo, row.executionOrderName, row.orderNo]
                .filter((value) => Boolean(value))
                .some((value) => value.toLowerCase().includes(keyword));
        });
        return this.paginate(filtered, query, (row) => this.toExecutionOrderItem(row));
    }
    async getContractDetail(id) {
        const record = await this.requireContract(id);
        return {
            ...this.toContractItem(record),
            attempts: await this.listAttempts('contract', record.id),
            payload: this.parseJson(record.payloadJson),
        };
    }
    async getExecutionOrderDetail(id) {
        const record = await this.requireExecutionOrder(id);
        return {
            ...this.toExecutionOrderItem(record),
            attempts: await this.listAttempts('execution_order', record.id),
            payload: this.parseJson(record.payloadJson),
        };
    }
    async retryContract(id, operatorName) {
        return this.processContract(await this.requireContract(id), operatorName, 'retry');
    }
    async retryExecutionOrder(id, operatorName) {
        return this.processExecutionOrder(await this.requireExecutionOrder(id), operatorName, 'retry');
    }
    async processPendingRecords(options) {
        const staleBefore = new Date(Date.now() - options.processingTimeoutMs);
        const [contracts, executionOrders] = await Promise.all([
            this.contractRepo.find({
                order: { createdAt: 'ASC', id: 'ASC' },
                take: options.batchSize,
                where: [
                    { processStatus: 'received' },
                    { processStatus: 'failed', retryCount: (0, typeorm_2.LessThan)(options.maxRetry) },
                    {
                        processStatus: 'processing',
                        retryCount: (0, typeorm_2.LessThan)(options.maxRetry),
                        updatedAt: (0, typeorm_2.LessThan)(staleBefore),
                    },
                ],
            }),
            this.executionOrderRepo.find({
                order: { createdAt: 'ASC', id: 'ASC' },
                take: options.batchSize,
                where: [
                    { processStatus: 'received' },
                    { processStatus: 'failed', retryCount: (0, typeorm_2.LessThan)(options.maxRetry) },
                    {
                        processStatus: 'processing',
                        retryCount: (0, typeorm_2.LessThan)(options.maxRetry),
                        updatedAt: (0, typeorm_2.LessThan)(staleBefore),
                    },
                ],
            }),
        ]);
        const result = {
            contracts: { processed: 0, failed: 0, skipped: 0, success: 0 },
            executionOrders: { processed: 0, failed: 0, skipped: 0, success: 0 },
        };
        for (const record of contracts) {
            const synced = await this.processContract(record, 'crm_db_poller', record.processStatus === 'received' ? 'automatic' : 'retry');
            result.contracts.processed += 1;
            if (synced.processStatus === 'success')
                result.contracts.success += 1;
            if (synced.processStatus === 'failed')
                result.contracts.failed += 1;
            if (synced.processStatus === 'skipped')
                result.contracts.skipped += 1;
        }
        for (const record of executionOrders) {
            const synced = await this.processExecutionOrder(record, 'crm_db_poller', record.processStatus === 'received' ? 'automatic' : 'retry');
            result.executionOrders.processed += 1;
            if (synced.processStatus === 'success')
                result.executionOrders.success += 1;
            if (synced.processStatus === 'failed')
                result.executionOrders.failed += 1;
            if (synced.processStatus === 'skipped')
                result.executionOrders.skipped += 1;
        }
        return result;
    }
    async processContract(record, actor, attemptType) {
        const claimed = await this.claimContract(record.id, attemptType);
        if (!claimed)
            return this.toContractItem(await this.requireContract(record.id));
        record = claimed;
        try {
            if (await this.shouldSkipContractRecord(record)) {
                record.failureReason = this.skipReason(record.eventType);
                record.lastProcessedAt = new Date();
                record.processStatus = 'skipped';
                await this.contractRepo.save(record);
                await this.createAttempt('contract', record.id, attemptType, 'skipped', actor, {
                    eventType: record.eventType,
                    sourceRecordId: record.sourceRecordId,
                    sourceUpdatedAt: record.sourceUpdatedAt,
                    sourceVersion: record.sourceVersion,
                }, record.failureReason);
                return this.toContractItem(record);
            }
            if (record.eventType === 'cancelled') {
                record.failureReason = 'CRM 事件类型为 cancelled，已跳过';
                record.lastProcessedAt = new Date();
                record.processStatus = 'skipped';
                await this.contractRepo.save(record);
                await this.createAttempt('contract', record.id, attemptType, 'skipped', actor, {
                    eventType: record.eventType,
                    sourceRecordId: record.sourceRecordId,
                    sourceUpdatedAt: record.sourceUpdatedAt,
                    sourceVersion: record.sourceVersion,
                }, record.failureReason);
                return this.toContractItem(record);
            }
            const imported = await this.importEnterprise(record.companyName, actor);
            record.enterpriseId = imported.enterpriseId;
            record.enterpriseName = imported.enterpriseName;
            record.failureReason = null;
            record.importResultJson = JSON.stringify(imported);
            record.lastProcessedAt = new Date();
            record.processStatus = 'success';
            await this.contractRepo.save(record);
            await this.createAttempt('contract', record.id, attemptType, 'success', actor, {
                enterpriseId: imported.enterpriseId,
                enterpriseName: imported.enterpriseName,
                existed: imported.existed,
            });
        }
        catch (error) {
            record.failureReason = this.getErrorMessage(error);
            record.lastProcessedAt = new Date();
            record.processStatus = 'failed';
            await this.contractRepo.save(record);
            await this.createAttempt('contract', record.id, attemptType, 'failed', actor, undefined, record.failureReason);
        }
        return this.toContractItem(record);
    }
    async processExecutionOrder(record, actor, attemptType) {
        const claimed = await this.claimExecutionOrder(record.id, attemptType);
        if (!claimed)
            return this.toExecutionOrderItem(await this.requireExecutionOrder(record.id));
        record = claimed;
        try {
            if (await this.shouldSkipExecutionOrderRecord(record)) {
                record.failureReason = this.skipReason(record.eventType);
                record.lastProcessedAt = new Date();
                record.processStatus = 'skipped';
                await this.executionOrderRepo.save(record);
                await this.createAttempt('execution_order', record.id, attemptType, 'skipped', actor, {
                    eventType: record.eventType,
                    sourceRecordId: record.sourceRecordId,
                    sourceUpdatedAt: record.sourceUpdatedAt,
                    sourceVersion: record.sourceVersion,
                }, record.failureReason);
                return this.toExecutionOrderItem(record);
            }
            if (record.eventType === 'cancelled') {
                record.failureReason = 'CRM 事件类型为 cancelled，已跳过';
                record.lastProcessedAt = new Date();
                record.processStatus = 'skipped';
                await this.executionOrderRepo.save(record);
                await this.createAttempt('execution_order', record.id, attemptType, 'skipped', actor, {
                    eventType: record.eventType,
                    sourceRecordId: record.sourceRecordId,
                    sourceUpdatedAt: record.sourceUpdatedAt,
                    sourceVersion: record.sourceVersion,
                }, record.failureReason);
                return this.toExecutionOrderItem(record);
            }
            const parsed = (0, crm_sync_name_parser_1.parseCrmExecutionOrderName)(record.executionOrderName);
            record.intellectualPropertyCount = parsed.intellectualPropertyCount;
            record.recognizedProjectCodes = parsed.projectCodes.join(',') || null;
            if (parsed.projectCodes.length === 0) {
                record.declarationIdsJson = JSON.stringify({});
                record.failureReason = '项目执行单名称未识别到高企或科小申报';
                record.lastProcessedAt = new Date();
                record.processStatus = 'skipped';
                await this.executionOrderRepo.save(record);
                await this.createAttempt('execution_order', record.id, attemptType, 'skipped', actor, {
                    intellectualPropertyCount: parsed.intellectualPropertyCount,
                }, record.failureReason);
                return this.toExecutionOrderItem(record);
            }
            const enterprise = await this.resolveExecutionEnterprise(record, actor);
            record.enterpriseId = enterprise.enterpriseId;
            record.enterpriseName = enterprise.enterpriseName;
            const declarationIds = this.parseDeclarationIds(record.declarationIdsJson);
            for (const projectCode of parsed.projectCodes) {
                if (!declarationIds[projectCode]) {
                    declarationIds[projectCode] = await this.createDeclaration(enterprise.enterpriseId, enterprise.enterpriseName, projectCode, record);
                    record.declarationIdsJson = JSON.stringify(declarationIds);
                    await this.executionOrderRepo.save(record);
                }
            }
            record.declarationIdsJson = JSON.stringify(declarationIds);
            record.failureReason = null;
            record.lastProcessedAt = new Date();
            record.processStatus = 'success';
            await this.executionOrderRepo.save(record);
            await this.createAttempt('execution_order', record.id, attemptType, 'success', actor, {
                declarationIds,
                intellectualPropertyCount: parsed.intellectualPropertyCount,
                projectCodes: parsed.projectCodes,
            });
        }
        catch (error) {
            record.failureReason = this.getErrorMessage(error);
            record.lastProcessedAt = new Date();
            record.processStatus = 'failed';
            await this.executionOrderRepo.save(record);
            await this.createAttempt('execution_order', record.id, attemptType, 'failed', actor, undefined, record.failureReason);
        }
        return this.toExecutionOrderItem(record);
    }
    async resolveExecutionEnterprise(record, actor) {
        if (record.enterpriseId && record.enterpriseName) {
            return { enterpriseId: record.enterpriseId, enterpriseName: record.enterpriseName };
        }
        if (record.contractNo) {
            const contract = await this.contractRepo.findOne({
                order: { updatedAt: 'DESC', id: 'DESC' },
                where: { contractNo: record.contractNo, processStatus: 'success' },
            });
            if (contract?.enterpriseId && contract.enterpriseName) {
                return { enterpriseId: contract.enterpriseId, enterpriseName: contract.enterpriseName };
            }
        }
        return this.importEnterprise(record.companyName, actor);
    }
    async importEnterprise(companyName, actor) {
        const normalizedCompanyName = this.normalizeCompanyName(companyName);
        const result = await this.enterpriseImportService.search(companyName, { username: actor });
        const match = result.items.find((item) => this.normalizeCompanyName(item.name) === normalizedCompanyName);
        if (!match) {
            throw new Error('天眼查未找到与 CRM 客户名称完全一致的企业');
        }
        const imported = await this.enterpriseImportService.confirm({
            createAccounts: false,
            externalId: match.externalId,
            selectedPersonIds: [],
        }, { username: actor });
        const resultData = imported;
        return resultData;
    }
    async createDeclaration(enterpriseId, enterpriseName, projectCode, record) {
        const project = await this.policyProjectRepo.findOne({
            where: { code: projectCode, enabled: 1 },
        });
        if (!project) {
            const projectLabel = projectCode === crm_sync_name_parser_1.CRM_PROJECT_CODES.GAOXIN
                ? '国家高新技术企业'
                : '省级科技型中小企业';
            throw new Error(`未配置已启用的“${projectLabel}”政策项目`);
        }
        const existing = await this.declarationRepo.findOne({
            order: { id: 'DESC' },
            where: {
                enterpriseId,
                projectId: project.id,
                status: (0, typeorm_2.In)(['draft', 'preparing', 'reviewing', 'submitted', 'rejected']),
            },
        });
        if (existing)
            return existing.id;
        const scheme = await this.resolveCrmDeclarationScheme(project.id);
        const saved = await this.declarationRepo.save(this.declarationRepo.create({
            currentNodeName: '草稿',
            deadline: null,
            declarationNo: `CRM-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
            enterpriseId,
            enterpriseName,
            missingMaterialCount: 0,
            policyFileIds: null,
            policyType: project.policyType,
            progress: 0,
            projectId: project.id,
            projectName: project.name,
            rejectedReason: null,
            schemeId: scheme?.id ?? null,
            schemeVersion: scheme?.version ?? null,
            snapshotJson: JSON.stringify({
                createdFrom: 'crm_execution_order',
                crmExecutionOrderId: record.id,
                crmExecutionOrderName: record.executionOrderName,
                crmOrderNo: record.orderNo,
                crmSourceRecordId: record.sourceRecordId,
                crmSourceUpdatedAt: record.sourceUpdatedAt,
                crmSourceVersion: record.sourceVersion,
                crmSyncEventType: record.eventType,
                intellectualPropertyCount: record.intellectualPropertyCount,
                scheme: scheme ? this.toCrmDeclarationSchemeSnapshot(scheme) : null,
                sourceRequestId: record.sourceRequestId,
            }),
            status: 'draft',
            submitTime: null,
        }));
        return saved.id;
    }
    async resolveCrmDeclarationScheme(projectId) {
        const schemes = await this.declarationSchemeRepo.find({
            where: { projectId, status: 'published' },
        });
        if (schemes.length === 0)
            return null;
        const now = new Date();
        return schemes
            .filter((scheme) => (!scheme.effectiveStartDate || scheme.effectiveStartDate <= now) &&
            (!scheme.effectiveEndDate || scheme.effectiveEndDate >= now))
            .sort((left, right) => {
            const leftDefaultRank = left.regionId ? 0 : 1;
            const rightDefaultRank = right.regionId ? 0 : 1;
            return (rightDefaultRank - leftDefaultRank ||
                Number(right.id) - Number(left.id));
        })[0] ?? null;
    }
    toCrmDeclarationSchemeSnapshot(scheme) {
        return {
            id: String(scheme.id),
            regionId: scheme.regionId ? String(scheme.regionId) : null,
            schemeName: scheme.schemeName,
            version: scheme.version,
        };
    }
    async shouldSkipContractRecord(record) {
        return this.hasNewerRecord(record, this.contractRepo, this.contractBusinessKey(record));
    }
    async shouldSkipExecutionOrderRecord(record) {
        return this.hasNewerRecord(record, this.executionOrderRepo, this.executionOrderBusinessKey(record));
    }
    async hasNewerRecord(record, repo, businessKey) {
        if (!businessKey || (!record.sourceUpdatedAt && !record.sourceVersion))
            return false;
        const rows = await repo.createQueryBuilder('record')
            .where(`record.${businessKey.dbColumn} = :businessKey`, { businessKey: businessKey.value })
            .andWhere('record.id <> :id', { id: record.id })
            .orderBy('record.source_updated_at', 'DESC')
            .addOrderBy('record.created_at', 'DESC')
            .addOrderBy('record.id', 'DESC')
            .getMany();
        return rows.some((other) => this.isNewerCrmEvent(other, record));
    }
    contractBusinessKey(record) {
        if (record.sourceRecordId) {
            return { column: 'sourceRecordId', dbColumn: 'source_record_id', value: record.sourceRecordId };
        }
        if (record.contractNo) {
            return { column: 'contractNo', dbColumn: 'contract_no', value: record.contractNo };
        }
        return null;
    }
    executionOrderBusinessKey(record) {
        if (record.sourceRecordId) {
            return { column: 'sourceRecordId', dbColumn: 'source_record_id', value: record.sourceRecordId };
        }
        return { column: 'orderNo', dbColumn: 'order_no', value: record.orderNo };
    }
    isNewerCrmEvent(other, current) {
        const currentTime = current.sourceUpdatedAt?.getTime();
        const otherTime = other.sourceUpdatedAt?.getTime();
        if (currentTime !== undefined && otherTime !== undefined && otherTime > currentTime)
            return true;
        if (currentTime !== undefined && otherTime !== undefined && otherTime < currentTime)
            return false;
        return this.compareSourceVersion(other.sourceVersion, current.sourceVersion) > 0;
    }
    compareSourceVersion(left, right) {
        if (!left || !right)
            return 0;
        const leftNumber = Number(left);
        const rightNumber = Number(right);
        if (Number.isFinite(leftNumber) && Number.isFinite(rightNumber)) {
            return leftNumber === rightNumber ? 0 : leftNumber > rightNumber ? 1 : -1;
        }
        return left.localeCompare(right, 'zh-CN', { numeric: true, sensitivity: 'base' });
    }
    skipReason(eventType) {
        if (eventType === 'cancelled')
            return 'CRM 事件类型为 cancelled，已跳过';
        return 'CRM 已存在更新版本事件，当前记录已跳过';
    }
    async createAttempt(recordType, recordId, attemptType, status, operatorName, result, failureReason) {
        await this.attemptLogRepo.save(this.attemptLogRepo.create({
            attemptType,
            failureReason: failureReason ?? null,
            operatorName: operatorName || null,
            recordId,
            recordType,
            resultJson: result === undefined ? null : JSON.stringify(result),
            status,
        }));
    }
    async listAttempts(recordType, recordId) {
        const rows = await this.attemptLogRepo.find({
            order: { createdAt: 'DESC', id: 'DESC' },
            where: { recordId, recordType },
        });
        return rows.map((row) => ({
            attemptType: row.attemptType,
            createdAt: row.createdAt,
            failureReason: row.failureReason,
            id: row.id,
            operatorName: row.operatorName,
            result: this.parseJson(row.resultJson),
            status: row.status,
        }));
    }
    async requireContract(id) {
        const record = await this.contractRepo.findOne({ where: { id } });
        if (!record)
            throw new common_1.NotFoundException('CRM 合同同步记录不存在');
        return record;
    }
    async requireExecutionOrder(id) {
        const record = await this.executionOrderRepo.findOne({ where: { id } });
        if (!record)
            throw new common_1.NotFoundException('CRM 执行单同步记录不存在');
        return record;
    }
    async claimContract(id, attemptType) {
        const result = await this.contractRepo.createQueryBuilder()
            .update()
            .set({
            failureReason: null,
            processStatus: 'processing',
            ...(attemptType === 'retry' ? { retryCount: () => 'retry_count + 1' } : {}),
        })
            .where('id = :id', { id })
            .andWhere('(process_status <> :processing OR updated_at < :staleBefore)', {
            processing: 'processing',
            staleBefore: new Date(Date.now() - this.processingTimeoutMs()),
        })
            .execute();
        return result.affected ? this.requireContract(id) : null;
    }
    async claimExecutionOrder(id, attemptType) {
        const result = await this.executionOrderRepo.createQueryBuilder()
            .update()
            .set({
            failureReason: null,
            processStatus: 'processing',
            ...(attemptType === 'retry' ? { retryCount: () => 'retry_count + 1' } : {}),
        })
            .where('id = :id', { id })
            .andWhere('(process_status <> :processing OR updated_at < :staleBefore)', {
            processing: 'processing',
            staleBefore: new Date(Date.now() - this.processingTimeoutMs()),
        })
            .execute();
        return result.affected ? this.requireExecutionOrder(id) : null;
    }
    async findContractAfterDuplicate(error, sourceRequestId) {
        if (!this.isUniqueConstraintError(error))
            return null;
        return this.contractRepo.findOne({ where: { sourceRequestId } });
    }
    async findExecutionOrderAfterDuplicate(error, sourceRequestId) {
        if (!this.isUniqueConstraintError(error))
            return null;
        return this.executionOrderRepo.findOne({ where: { sourceRequestId } });
    }
    toContractItem(record, duplicate = false) {
        return {
            accountManagerName: record.accountManagerName,
            companyName: record.companyName,
            contractName: record.contractName,
            contractNo: record.contractNo,
            createdAt: record.createdAt,
            customerContractNo: record.customerContractNo,
            duplicate,
            eventType: record.eventType,
            enterpriseId: record.enterpriseId,
            enterpriseName: record.enterpriseName,
            failureReason: record.failureReason,
            id: record.id,
            lastProcessedAt: record.lastProcessedAt,
            processStatus: record.processStatus,
            retryCount: record.retryCount,
            sequenceNo: record.sequenceNo,
            sourceRecordId: record.sourceRecordId,
            sourceRequestId: record.sourceRequestId,
            sourceUpdatedAt: record.sourceUpdatedAt,
            sourceVersion: record.sourceVersion,
            updatedAt: record.updatedAt,
            vendorName: record.vendorName,
        };
    }
    toExecutionOrderItem(record, duplicate = false) {
        return {
            accountManagerName: record.accountManagerName,
            companyName: record.companyName,
            contractNo: record.contractNo,
            contractReviewStatus: record.contractReviewStatus,
            createdAt: record.createdAt,
            declarationIds: this.parseDeclarationIds(record.declarationIdsJson),
            duplicate,
            eventType: record.eventType,
            enterpriseId: record.enterpriseId,
            enterpriseName: record.enterpriseName,
            executionDepartment: record.executionDepartment,
            executionOrderName: record.executionOrderName,
            failureReason: record.failureReason,
            id: record.id,
            intellectualPropertyCount: record.intellectualPropertyCount,
            isCarriedForward: record.isCarriedForward,
            lastProcessedAt: record.lastProcessedAt,
            orderNo: record.orderNo,
            processStatus: record.processStatus,
            productManagerName: record.productManagerName,
            projectCodes: this.parseProjectCodes(record.recognizedProjectCodes),
            retryCount: record.retryCount,
            sourceRecordId: record.sourceRecordId,
            sourceRequestId: record.sourceRequestId,
            sourceUpdatedAt: record.sourceUpdatedAt,
            sourceVersion: record.sourceVersion,
            updatedAt: record.updatedAt,
        };
    }
    paginate(rows, query, map) {
        const page = Math.max(1, Number(this.getQueryValue(query.page) ?? 1) || 1);
        const pageSize = Math.min(100, Math.max(1, Number(this.getQueryValue(query.pageSize) ?? 20) || 20));
        return {
            items: rows.slice((page - 1) * pageSize, page * pageSize).map(map),
            total: rows.length,
        };
    }
    parseDeclarationIds(value) {
        const parsed = this.parseJson(value);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
            return {};
        return Object.entries(parsed).reduce((result, [projectCode, declarationId]) => {
            if (typeof declarationId === 'string' && declarationId) {
                result[projectCode] = declarationId;
            }
            return result;
        }, {});
    }
    parseProjectCodes(value) {
        return (value ?? '').split(',').map((item) => item.trim()).filter(Boolean);
    }
    parseJson(value) {
        if (!value)
            return null;
        try {
            return JSON.parse(value);
        }
        catch {
            return null;
        }
    }
    normalizeRequired(value, message) {
        const normalized = value?.trim();
        if (!normalized)
            throw new common_1.BadRequestException(message);
        return normalized;
    }
    normalizeEventType(value) {
        const normalized = value?.trim() || 'created';
        if (normalized === 'created' || normalized === 'updated' || normalized === 'cancelled') {
            return normalized;
        }
        throw new common_1.BadRequestException('eventType 必须为 created、updated 或 cancelled');
    }
    toNullable(value) {
        const normalized = value?.trim();
        return normalized || null;
    }
    toNullableDate(value) {
        const normalized = value?.trim();
        if (!normalized)
            return null;
        const parsed = new Date(normalized);
        if (Number.isNaN(parsed.getTime()))
            throw new common_1.BadRequestException('sourceUpdatedAt 时间格式无效');
        return parsed;
    }
    normalizeCompanyName(value) {
        return value
            .replace(/[()（）\s]/gu, '')
            .trim()
            .toLocaleLowerCase('zh-CN');
    }
    getErrorMessage(error) {
        if (error instanceof Error && error.message)
            return error.message.slice(0, 1000);
        return 'CRM 同步处理失败';
    }
    getQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    isTokenEqual(value, expected) {
        const valueBuffer = Buffer.from(value);
        const expectedBuffer = Buffer.from(expected);
        return valueBuffer.length === expectedBuffer.length && (0, node_crypto_1.timingSafeEqual)(valueBuffer, expectedBuffer);
    }
    isUniqueConstraintError(error) {
        if (!error || typeof error !== 'object')
            return false;
        const databaseError = error;
        return databaseError.code === 'ER_DUP_ENTRY' || databaseError.errno === 1062;
    }
    processingTimeoutMs() {
        return this.positiveIntegerConfig('CRM_SYNC_PROCESSING_TIMEOUT_MS', 15 * 60 * 1000);
    }
    positiveIntegerConfig(key, fallback) {
        const value = Number(this.configService.get(key));
        return Number.isSafeInteger(value) && value > 0 ? value : fallback;
    }
};
exports.CrmSyncService = CrmSyncService;
exports.CrmSyncService = CrmSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(client_declaration_entity_1.ClientDeclarationEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(crm_contract_sync_record_entity_1.CrmContractSyncRecordEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(crm_execution_order_sync_record_entity_1.CrmExecutionOrderSyncRecordEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(crm_sync_attempt_log_entity_1.CrmSyncAttemptLogEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(declaration_scheme_entity_1.DeclarationSchemeEntity)),
    __param(5, (0, typeorm_1.InjectRepository)(policy_project_entity_1.PolicyProjectEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        config_1.ConfigService,
        import_service_1.EnterpriseImportService])
], CrmSyncService);
