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
exports.CrmIntegrationService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const node_crypto_1 = require("node:crypto");
const typeorm_2 = require("typeorm");
const crm_integration_client_entity_1 = require("../../infrastructure/database/entities/crm-integration-client.entity");
const crm_integration_inbound_request_entity_1 = require("../../infrastructure/database/entities/crm-integration-inbound-request.entity");
const crm_integration_key_entity_1 = require("../../infrastructure/database/entities/crm-integration-key.entity");
const crm_integration_nonce_entity_1 = require("../../infrastructure/database/entities/crm-integration-nonce.entity");
const crm_integration_outbox_task_entity_1 = require("../../infrastructure/database/entities/crm-integration-outbox-task.entity");
const crm_sync_service_1 = require("./crm-sync.service");
const MAX_BODY_BYTES = 64 * 1024;
const MAX_CLOCK_SKEW_SECONDS = 5 * 60;
const NONCE_TTL_SECONDS = 10 * 60;
const MAX_TASK_ATTEMPTS = 5;
let CrmIntegrationService = class CrmIntegrationService {
    constructor(dataSource, clientRepo, inboundRepo, keyRepo, nonceRepo, taskRepo, configService, crmSyncService) {
        this.dataSource = dataSource;
        this.clientRepo = clientRepo;
        this.inboundRepo = inboundRepo;
        this.keyRepo = keyRepo;
        this.nonceRepo = nonceRepo;
        this.taskRepo = taskRepo;
        this.configService = configService;
        this.crmSyncService = crmSyncService;
        this.draining = false;
        this.lastNonceCleanupAt = 0;
        this.workerTimer = null;
    }
    onModuleInit() {
        this.workerTimer = setInterval(() => void this.drainQueue().catch(() => undefined), 1000);
        void this.drainQueue().catch(() => undefined);
    }
    onModuleDestroy() {
        if (this.workerTimer)
            clearInterval(this.workerTimer);
        this.workerTimer = null;
    }
    async createClient(input) {
        const appId = (input.appId?.trim() || `crm_${(0, node_crypto_1.randomBytes)(9).toString('base64url')}`).trim();
        if (!/^[A-Za-z0-9_-]{3,64}$/u.test(appId)) {
            throw new common_1.BadRequestException('appId 只能包含字母、数字、下划线和短横线');
        }
        const name = input.name.trim();
        if (!name)
            throw new common_1.BadRequestException('调用方名称不能为空');
        const existing = await this.clientRepo.findOne({ where: { appId } });
        if (existing)
            throw new common_1.ConflictException('appId 已存在');
        const saved = await this.clientRepo.save(this.clientRepo.create({
            allowedIpCidrs: this.toNullable(input.allowedIpCidrs),
            appId,
            name,
            rateLimitPerMinute: input.rateLimitPerMinute ?? 60,
            status: 1,
        }));
        return this.toClientItem(saved, []);
    }
    async createKey(clientId, input) {
        const client = await this.requireClient(clientId);
        const keyId = (input.keyId?.trim() || `key_${(0, node_crypto_1.randomBytes)(6).toString('base64url')}`).trim();
        if (!/^[A-Za-z0-9_-]{3,64}$/u.test(keyId)) {
            throw new common_1.BadRequestException('keyId 只能包含字母、数字、下划线和短横线');
        }
        const existed = await this.keyRepo.findOne({ where: { clientId: client.id, keyId } });
        if (existed)
            throw new common_1.ConflictException('keyId 已存在');
        const expiresAt = this.parseOptionalDate(input.expiresAt);
        const secret = (0, node_crypto_1.randomBytes)(32).toString('base64url');
        const saved = await this.keyRepo.save(this.keyRepo.create({
            clientId: client.id,
            expiresAt,
            keyId,
            lastUsedAt: null,
            scopes: this.normalizeScopes(input.scopes),
            secretEncrypted: this.encryptSecret(secret),
            status: 1,
        }));
        return {
            ...this.toKeyItem(saved),
            secret,
        };
    }
    async disableKey(id) {
        const key = await this.keyRepo.findOne({ where: { id } });
        if (!key)
            throw new common_1.NotFoundException('CRM 密钥不存在');
        key.status = 0;
        await this.keyRepo.save(key);
        return this.toKeyItem(key);
    }
    async listClients() {
        const [clients, keys] = await Promise.all([
            this.clientRepo.find({ order: { createdAt: 'DESC', id: 'DESC' } }),
            this.keyRepo.find({ order: { createdAt: 'DESC', id: 'DESC' } }),
        ]);
        return clients.map((client) => this.toClientItem(client, keys.filter((key) => key.clientId === client.id)));
    }
    async listInboundRequests(query) {
        const page = Math.max(1, Number(this.queryValue(query.page) ?? 1) || 1);
        const pageSize = Math.min(100, Math.max(1, Number(this.queryValue(query.pageSize) ?? 20) || 20));
        const rows = await this.inboundRepo.find({ order: { updatedAt: 'DESC', id: 'DESC' } });
        const clientId = this.queryValue(query.clientId)?.trim();
        const processStatus = this.queryValue(query.processStatus)?.trim();
        const keyword = this.queryValue(query.keyword)?.trim().toLowerCase();
        const filtered = rows.filter((item) => {
            if (clientId && item.clientId !== clientId)
                return false;
            if (processStatus && item.processStatus !== processStatus)
                return false;
            if (!keyword)
                return true;
            return [item.sourceRequestId, item.requestType, item.requestIp]
                .filter((value) => Boolean(value))
                .some((value) => value.toLowerCase().includes(keyword));
        });
        return {
            items: filtered.slice((page - 1) * pageSize, page * pageSize).map((item) => this.toInboundItem(item)),
            total: filtered.length,
        };
    }
    async retryInboundRequest(id) {
        const inbound = await this.inboundRepo.findOne({ where: { id } });
        if (!inbound)
            throw new common_1.NotFoundException('CRM 入站请求不存在');
        const task = await this.taskRepo.findOne({ where: { inboundRequestId: inbound.id } });
        if (!task)
            throw new common_1.NotFoundException('CRM 异步任务不存在');
        if (task.status === 'processing')
            throw new common_1.ConflictException('CRM 请求正在处理中');
        inbound.failureReason = null;
        inbound.processStatus = 'accepted';
        inbound.processedAt = null;
        task.availableAt = new Date();
        task.completedAt = null;
        task.lastError = null;
        task.lockedAt = null;
        task.status = 'pending';
        await Promise.all([this.inboundRepo.save(inbound), this.taskRepo.save(task)]);
        void this.drainQueue();
        return this.toInboundItem(inbound);
    }
    async acceptContract(input, request) {
        return this.accept('contract', input, request);
    }
    async acceptExecutionOrder(input, request) {
        return this.accept('execution_order', input, request);
    }
    async getExternalRequestStatus(requestType, sourceRequestId, request) {
        const caller = await this.verifyRequest('status', request);
        const normalizedId = this.requiredString(sourceRequestId, 'sourceRequestId 不能为空');
        const sourceRequestHash = this.sha256(Buffer.from(normalizedId, 'utf8'));
        const inbound = await this.inboundRepo.findOne({
            where: {
                clientId: caller.client.id,
                requestType,
                sourceRequestHash,
            },
        });
        if (!inbound || inbound.sourceRequestId !== normalizedId)
            throw new common_1.NotFoundException('CRM 请求记录不存在');
        return this.toInboundItem(inbound);
    }
    async accept(requestType, input, request) {
        const caller = await this.verifyRequest(requestType === 'contract' ? 'contracts' : 'execution_orders', request);
        const normalizedInput = this.normalizeInput(requestType, input);
        const sourceRequestId = this.requiredString(normalizedInput.sourceRequestId, 'sourceRequestId 不能为空');
        const sourceRequestHash = this.sha256(Buffer.from(sourceRequestId, 'utf8'));
        const bodyHash = this.sha256(request.body);
        const now = new Date();
        await this.assertRateLimit(caller.client, now);
        try {
            const acceptance = await this.dataSource.transaction(async (manager) => {
                const nonceRepo = manager.getRepository(crm_integration_nonce_entity_1.CrmIntegrationNonceEntity);
                const inboundRepo = manager.getRepository(crm_integration_inbound_request_entity_1.CrmIntegrationInboundRequestEntity);
                const taskRepo = manager.getRepository(crm_integration_outbox_task_entity_1.CrmIntegrationOutboxTaskEntity);
                await nonceRepo.save(nonceRepo.create({
                    clientId: caller.client.id,
                    expiresAt: new Date(now.getTime() + NONCE_TTL_SECONDS * 1000),
                    nonce: this.header(request.headers, 'x-crm-nonce'),
                }));
                const existing = await inboundRepo.findOne({
                    where: { clientId: caller.client.id, requestType, sourceRequestHash },
                });
                if (existing) {
                    if (existing.sourceRequestId !== sourceRequestId) {
                        throw new common_1.ConflictException('sourceRequestId 摘要冲突');
                    }
                    if (!this.isEqual(existing.bodyHash, bodyHash)) {
                        throw new common_1.ConflictException('同一 sourceRequestId 的请求内容不一致');
                    }
                    return { duplicate: true, inbound: existing };
                }
                const saved = await inboundRepo.save(inboundRepo.create({
                    bodyHash,
                    clientId: caller.client.id,
                    failureReason: null,
                    keyId: caller.key.keyId,
                    processStatus: 'accepted',
                    processedAt: null,
                    requestIp: this.toNullable(request.ip),
                    requestJson: JSON.stringify(normalizedInput),
                    requestType,
                    sourceRequestId,
                    sourceRequestHash,
                    syncRecordId: null,
                    syncRecordType: null,
                }));
                await taskRepo.save(taskRepo.create({
                    attemptCount: 0,
                    availableAt: now,
                    completedAt: null,
                    inboundRequestId: saved.id,
                    lastError: null,
                    lockedAt: null,
                    requestType,
                    status: 'pending',
                }));
                return { duplicate: false, inbound: saved };
            });
            void this.drainQueue();
            return {
                ...this.toInboundItem(acceptance.inbound),
                duplicate: acceptance.duplicate,
            };
        }
        catch (error) {
            if (!this.isUniqueConstraintError(error))
                throw error;
            const existing = await this.inboundRepo.findOne({
                where: { clientId: caller.client.id, requestType, sourceRequestHash },
            });
            if (existing && existing.sourceRequestId === sourceRequestId && this.isEqual(existing.bodyHash, bodyHash)) {
                return { ...this.toInboundItem(existing), duplicate: true };
            }
            throw new common_1.ConflictException('请求随机数已使用或 sourceRequestId 冲突');
        }
    }
    async verifyRequest(requiredScope, request) {
        if (request.body.length > MAX_BODY_BYTES)
            throw new common_1.BadRequestException('请求体超过 64 KiB 限制');
        const appId = this.header(request.headers, 'x-crm-app-id');
        const keyId = this.header(request.headers, 'x-crm-key-id');
        const nonce = this.header(request.headers, 'x-crm-nonce');
        const signature = this.header(request.headers, 'x-crm-signature');
        const timestamp = this.header(request.headers, 'x-crm-timestamp');
        const bodyHash = this.header(request.headers, 'x-crm-body-sha256');
        if (!appId || !keyId || !nonce || !signature || !timestamp || !bodyHash) {
            throw new common_1.UnauthorizedException('缺少 CRM v2 签名请求头');
        }
        if (!/^[A-Za-z0-9_-]{16,128}$/u.test(nonce))
            throw new common_1.BadRequestException('CRM nonce 格式无效');
        if (!/^\d{10}$/u.test(timestamp))
            throw new common_1.BadRequestException('CRM timestamp 格式无效');
        const timestampSeconds = Number(timestamp);
        if (Math.abs(Math.floor(Date.now() / 1000) - timestampSeconds) > MAX_CLOCK_SKEW_SECONDS) {
            throw new common_1.UnauthorizedException('CRM 请求时间超出允许范围');
        }
        const actualBodyHash = this.sha256(request.body);
        if (!/^[a-f0-9]{64}$/iu.test(bodyHash) || !this.isEqual(bodyHash.toLowerCase(), actualBodyHash)) {
            throw new common_1.BadRequestException('CRM 请求体摘要不匹配');
        }
        const client = await this.clientRepo.findOne({ where: { appId, status: 1 } });
        if (!client)
            throw new common_1.UnauthorizedException('CRM 调用方无效或已停用');
        if (!this.isIpAllowed(client.allowedIpCidrs, request.ip))
            throw new common_1.ForbiddenException('CRM 来源 IP 未获授权');
        const key = await this.keyRepo.findOne({ where: { clientId: client.id, keyId, status: 1 } });
        if (!key || (key.expiresAt && key.expiresAt.getTime() <= Date.now())) {
            throw new common_1.UnauthorizedException('CRM 密钥无效、已停用或已过期');
        }
        if (!this.parseScopes(key.scopes).has(requiredScope))
            throw new common_1.ForbiddenException('CRM 密钥没有该接口权限');
        const canonical = [request.method.toUpperCase(), request.pathAndQuery, timestamp, nonce, actualBodyHash].join('\n');
        const expected = (0, node_crypto_1.createHmac)('sha256', this.decryptSecret(key.secretEncrypted))
            .update(canonical, 'utf8')
            .digest('base64url');
        if (!this.isEqual(signature, expected))
            throw new common_1.UnauthorizedException('CRM 请求签名无效');
        key.lastUsedAt = new Date();
        await this.keyRepo.save(key);
        return { client, key };
    }
    async drainQueue() {
        if (this.draining)
            return;
        this.draining = true;
        try {
            const now = new Date();
            if (now.getTime() - this.lastNonceCleanupAt > 60_000) {
                await this.nonceRepo.delete({ expiresAt: (0, typeorm_2.LessThan)(now) });
                this.lastNonceCleanupAt = now.getTime();
            }
            await this.taskRepo.createQueryBuilder()
                .update()
                .set({ availableAt: now, lockedAt: null, status: 'retry' })
                .where('status = :status AND locked_at < :staleBefore', {
                staleBefore: new Date(now.getTime() - 15 * 60 * 1000),
                status: 'processing',
            })
                .execute();
            const tasks = await this.taskRepo.find({
                order: { availableAt: 'ASC', id: 'ASC' },
                take: 10,
                where: [
                    { availableAt: (0, typeorm_2.LessThanOrEqual)(now), status: 'pending' },
                    { availableAt: (0, typeorm_2.LessThanOrEqual)(now), status: 'retry' },
                ],
            });
            for (const task of tasks) {
                const claimed = await this.taskRepo.update({ id: task.id, status: (0, typeorm_2.In)(['pending', 'retry']) }, { lockedAt: new Date(), status: 'processing' });
                if (!claimed.affected)
                    continue;
                await this.processTask(task.id);
            }
        }
        finally {
            this.draining = false;
        }
    }
    async processTask(taskId) {
        const task = await this.taskRepo.findOne({ where: { id: taskId, status: 'processing' } });
        if (!task)
            return;
        const inbound = await this.inboundRepo.findOne({ where: { id: task.inboundRequestId } });
        if (!inbound) {
            task.status = 'failed';
            task.lastError = '入站请求不存在';
            task.completedAt = new Date();
            await this.taskRepo.save(task);
            return;
        }
        inbound.processStatus = 'processing';
        inbound.failureReason = null;
        await this.inboundRepo.save(inbound);
        try {
            const internalSourceRequestId = `v2-${inbound.clientId}-${(0, node_crypto_1.createHash)('sha256')
                .update(`${inbound.requestType}:${inbound.sourceRequestId}`, 'utf8').digest('hex')}`;
            const result = inbound.syncRecordId && inbound.syncRecordType === inbound.requestType
                ? inbound.requestType === 'contract'
                    ? await this.crmSyncService.retryContract(inbound.syncRecordId, 'crm_v2')
                    : await this.crmSyncService.retryExecutionOrder(inbound.syncRecordId, 'crm_v2')
                : inbound.requestType === 'contract'
                    ? await this.crmSyncService.receiveContract({
                        ...this.parsePayload(inbound.requestJson, 'contract'),
                        sourceRequestId: internalSourceRequestId,
                    })
                    : await this.crmSyncService.receiveExecutionOrder({
                        ...this.parsePayload(inbound.requestJson, 'execution_order'),
                        sourceRequestId: internalSourceRequestId,
                    });
            const typedResult = result;
            inbound.failureReason = typedResult.failureReason;
            inbound.processStatus = typedResult.processStatus === 'received'
                ? 'processing'
                : typedResult.processStatus;
            inbound.processedAt = new Date();
            inbound.syncRecordId = typedResult.id;
            inbound.syncRecordType = inbound.requestType;
            await this.inboundRepo.save(inbound);
            task.completedAt = new Date();
            task.lastError = null;
            task.status = 'completed';
            await this.taskRepo.save(task);
        }
        catch (error) {
            task.attemptCount += 1;
            task.lastError = this.errorMessage(error);
            if (task.attemptCount >= MAX_TASK_ATTEMPTS) {
                inbound.failureReason = task.lastError;
                inbound.processStatus = 'failed';
                inbound.processedAt = new Date();
                task.completedAt = new Date();
                task.status = 'failed';
            }
            else {
                task.availableAt = new Date(Date.now() + Math.min(60_000, 1000 * (2 ** task.attemptCount)));
                task.status = 'retry';
            }
            await Promise.all([this.inboundRepo.save(inbound), this.taskRepo.save(task)]);
        }
    }
    async assertRateLimit(client, now) {
        const count = await this.inboundRepo.count({
            where: { clientId: client.id, createdAt: (0, typeorm_2.MoreThanOrEqual)(new Date(now.getTime() - 60_000)) },
        });
        if (count >= client.rateLimitPerMinute)
            throw new common_1.HttpException('CRM 调用频率超过限制', 429);
    }
    async requireClient(id) {
        const client = await this.clientRepo.findOne({ where: { id } });
        if (!client)
            throw new common_1.NotFoundException('CRM 调用方不存在');
        return client;
    }
    parsePayload(value, requestType) {
        try {
            const parsed = JSON.parse(value);
            if (!parsed || typeof parsed !== 'object')
                throw new Error('not an object');
            return requestType === 'contract'
                ? parsed
                : parsed;
        }
        catch {
            throw new Error('CRM 入站请求数据无法解析');
        }
    }
    normalizeInput(requestType, value) {
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            throw new common_1.BadRequestException('CRM 请求体必须是 JSON 对象');
        }
        const input = value;
        const contractRules = {
            accountManagerName: { max: 64 },
            companyName: { max: 255, required: true },
            contractName: { max: 255 },
            contractNo: { max: 128 },
            customerContractNo: { max: 128 },
            eventType: { max: 32 },
            sequenceNo: { max: 64 },
            sourceRecordId: { max: 128 },
            sourceRequestId: { max: 128, required: true },
            sourceUpdatedAt: { max: 40 },
            sourceVersion: { max: 64 },
            vendorName: { max: 128 },
        };
        const executionOrderRules = {
            accountManagerName: { max: 64 },
            companyName: { max: 255, required: true },
            contractNo: { max: 128 },
            contractReviewStatus: { max: 64 },
            eventType: { max: 32 },
            executionDepartment: { max: 128 },
            executionOrderName: { max: 500, required: true },
            isCarriedForward: { max: 32 },
            orderNo: { max: 128, required: true },
            productManagerName: { max: 64 },
            sourceRecordId: { max: 128 },
            sourceRequestId: { max: 128, required: true },
            sourceUpdatedAt: { max: 40 },
            sourceVersion: { max: 64 },
        };
        const rules = requestType === 'contract' ? contractRules : executionOrderRules;
        const normalized = {};
        for (const key of Object.keys(input)) {
            if (!(key in rules))
                throw new common_1.BadRequestException(`不允许的 CRM 请求字段：${key}`);
        }
        for (const [key, rule] of Object.entries(rules)) {
            const field = input[key];
            if (field === undefined) {
                if (rule.required)
                    throw new common_1.BadRequestException(`${key} 不能为空`);
                continue;
            }
            if (typeof field !== 'string')
                throw new common_1.BadRequestException(`${key} 必须是字符串`);
            const text = field.trim();
            if (rule.required && !text)
                throw new common_1.BadRequestException(`${key} 不能为空`);
            if (text.length > rule.max)
                throw new common_1.BadRequestException(`${key} 长度不能超过 ${rule.max}`);
            if (key === 'eventType' && !['cancelled', 'created', 'updated'].includes(text)) {
                throw new common_1.BadRequestException('eventType 必须为 created、updated 或 cancelled');
            }
            if (text)
                normalized[key] = text;
        }
        return normalized;
    }
    toClientItem(client, keys) {
        return {
            allowedIpCidrs: client.allowedIpCidrs,
            appId: client.appId,
            createdAt: client.createdAt,
            id: client.id,
            keys: keys.map((key) => this.toKeyItem(key)),
            name: client.name,
            rateLimitPerMinute: client.rateLimitPerMinute,
            status: client.status,
            updatedAt: client.updatedAt,
        };
    }
    toInboundItem(item) {
        return {
            clientId: item.clientId,
            createdAt: item.createdAt,
            failureReason: item.failureReason,
            id: item.id,
            processStatus: item.processStatus,
            processedAt: item.processedAt,
            requestType: item.requestType,
            sourceRequestId: item.sourceRequestId,
            syncRecordId: item.syncRecordId,
            syncRecordType: item.syncRecordType,
            updatedAt: item.updatedAt,
        };
    }
    toKeyItem(key) {
        return {
            createdAt: key.createdAt,
            expiresAt: key.expiresAt,
            id: key.id,
            keyId: key.keyId,
            lastUsedAt: key.lastUsedAt,
            scopes: [...this.parseScopes(key.scopes)],
            status: key.status,
            updatedAt: key.updatedAt,
        };
    }
    encryptSecret(secret) {
        const iv = (0, node_crypto_1.randomBytes)(12);
        const cipher = (0, node_crypto_1.createCipheriv)('aes-256-gcm', this.encryptionKey(), iv);
        const encrypted = Buffer.concat([cipher.update(secret, 'utf8'), cipher.final()]);
        const tag = cipher.getAuthTag();
        return [iv, tag, encrypted].map((part) => part.toString('base64url')).join('.');
    }
    decryptSecret(value) {
        const [ivValue, tagValue, encryptedValue] = value.split('.');
        if (!ivValue || !tagValue || !encryptedValue)
            throw new common_1.InternalServerErrorException('CRM 密钥密文无效');
        try {
            const decipher = (0, node_crypto_1.createDecipheriv)('aes-256-gcm', this.encryptionKey(), Buffer.from(ivValue, 'base64url'));
            decipher.setAuthTag(Buffer.from(tagValue, 'base64url'));
            return Buffer.concat([
                decipher.update(Buffer.from(encryptedValue, 'base64url')),
                decipher.final(),
            ]).toString('utf8');
        }
        catch {
            throw new common_1.InternalServerErrorException('CRM 密钥无法解密');
        }
    }
    encryptionKey() {
        const configured = this.configService.get('CRM_INTEGRATION_ENCRYPTION_KEY')?.trim();
        if (!configured)
            throw new common_1.ServiceUnavailableException('缺少 CRM_INTEGRATION_ENCRYPTION_KEY 配置');
        const key = Buffer.from(configured, 'base64url');
        if (key.length !== 32)
            throw new common_1.ServiceUnavailableException('CRM_INTEGRATION_ENCRYPTION_KEY 必须是 32 字节 Base64URL 值');
        return key;
    }
    header(headers, name) {
        const value = headers[name];
        const normalized = Array.isArray(value) ? value[0] : value;
        return normalized?.trim() ?? '';
    }
    isIpAllowed(configured, requestIp) {
        if (!configured?.trim())
            return true;
        const ip = this.normalizeIp(requestIp);
        if (!ip)
            return false;
        return configured.split(',').map((item) => item.trim()).filter(Boolean).some((rule) => {
            if (rule === '*')
                return true;
            if (!rule.includes('/'))
                return this.normalizeIp(rule) === ip;
            return this.isIpv4InCidr(ip, rule);
        });
    }
    isIpv4InCidr(ip, cidr) {
        const [network, bitsValue] = cidr.split('/');
        const bits = Number(bitsValue);
        const ipValue = this.ipv4ToNumber(ip);
        const networkValue = this.ipv4ToNumber(network ?? '');
        if (ipValue === null || networkValue === null || !Number.isInteger(bits) || bits < 0 || bits > 32)
            return false;
        const mask = bits === 0 ? 0 : (0xffff_ffff << (32 - bits)) >>> 0;
        return (ipValue & mask) === (networkValue & mask);
    }
    ipv4ToNumber(value) {
        const parts = value.split('.');
        if (parts.length !== 4)
            return null;
        const numbers = parts.map((part) => Number(part));
        if (numbers.some((part) => !Number.isInteger(part) || part < 0 || part > 255))
            return null;
        return (((numbers[0] << 24) >>> 0) + (numbers[1] << 16) + (numbers[2] << 8) + numbers[3]) >>> 0;
    }
    normalizeIp(value) {
        const normalized = value?.trim().replace(/^::ffff:/u, '');
        return normalized || null;
    }
    normalizeScopes(value) {
        const scopes = this.parseScopes(value ?? 'contracts,execution_orders,status');
        if (scopes.size === 0)
            throw new common_1.BadRequestException('CRM 密钥权限不能为空');
        const allowed = new Set(['contracts', 'execution_orders', 'status']);
        if ([...scopes].some((scope) => !allowed.has(scope))) {
            throw new common_1.BadRequestException('CRM 密钥权限不合法');
        }
        return [...scopes].sort().join(',');
    }
    parseScopes(value) {
        return new Set(value.split(',').map((item) => item.trim()).filter(Boolean));
    }
    parseOptionalDate(value) {
        if (!value?.trim())
            return null;
        const parsed = new Date(value);
        if (Number.isNaN(parsed.getTime()) || parsed.getTime() <= Date.now()) {
            throw new common_1.BadRequestException('密钥过期时间必须是未来的有效日期');
        }
        return parsed;
    }
    queryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    requiredString(value, message) {
        const normalized = value?.trim();
        if (!normalized)
            throw new common_1.BadRequestException(message);
        return normalized;
    }
    toNullable(value) {
        const normalized = value?.trim();
        return normalized || null;
    }
    sha256(value) {
        return (0, node_crypto_1.createHash)('sha256').update(value).digest('hex');
    }
    isEqual(value, expected) {
        const valueBuffer = Buffer.from(value);
        const expectedBuffer = Buffer.from(expected);
        return valueBuffer.length === expectedBuffer.length && (0, node_crypto_1.timingSafeEqual)(valueBuffer, expectedBuffer);
    }
    errorMessage(error) {
        return error instanceof Error && error.message ? error.message.slice(0, 1000) : 'CRM 异步任务处理失败';
    }
    isUniqueConstraintError(error) {
        if (!error || typeof error !== 'object')
            return false;
        const databaseError = error;
        return databaseError.code === 'ER_DUP_ENTRY' || databaseError.errno === 1062;
    }
};
exports.CrmIntegrationService = CrmIntegrationService;
exports.CrmIntegrationService = CrmIntegrationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectDataSource)()),
    __param(1, (0, typeorm_1.InjectRepository)(crm_integration_client_entity_1.CrmIntegrationClientEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(crm_integration_inbound_request_entity_1.CrmIntegrationInboundRequestEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(crm_integration_key_entity_1.CrmIntegrationKeyEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(crm_integration_nonce_entity_1.CrmIntegrationNonceEntity)),
    __param(5, (0, typeorm_1.InjectRepository)(crm_integration_outbox_task_entity_1.CrmIntegrationOutboxTaskEntity)),
    __metadata("design:paramtypes", [typeorm_2.DataSource,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        config_1.ConfigService,
        crm_sync_service_1.CrmSyncService])
], CrmIntegrationService);
