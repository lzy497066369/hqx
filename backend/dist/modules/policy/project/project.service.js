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
exports.PolicyProjectService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../../common/utils/date.util");
const flow_date_util_1 = require("../../../common/utils/flow-date.util");
const policy_project_entity_1 = require("../../../infrastructure/database/entities/policy-project.entity");
const declaration_scheme_entity_1 = require("../../../infrastructure/database/entities/declaration-scheme.entity");
const declaration_preset_entity_1 = require("../../../infrastructure/database/entities/declaration-preset.entity");
const project_material_requirement_entity_1 = require("../../../infrastructure/database/entities/project-material-requirement.entity");
const project_material_requirement_item_entity_1 = require("../../../infrastructure/database/entities/project-material-requirement-item.entity");
const region_entity_1 = require("../../../infrastructure/database/entities/region.entity");
const region_policy_file_entity_1 = require("../../../infrastructure/database/entities/region-policy-file.entity");
const system_utils_1 = require("../../system/shared/system.utils");
let PolicyProjectService = class PolicyProjectService {
    constructor(dataSource, projectRepo, declarationSchemeRepo, declarationPresetRepo, projectMaterialRequirementRepo, projectMaterialRequirementItemRepo, fileRepo, regionRepo) {
        this.dataSource = dataSource;
        this.projectRepo = projectRepo;
        this.declarationSchemeRepo = declarationSchemeRepo;
        this.declarationPresetRepo = declarationPresetRepo;
        this.projectMaterialRequirementRepo = projectMaterialRequirementRepo;
        this.projectMaterialRequirementItemRepo = projectMaterialRequirementItemRepo;
        this.fileRepo = fileRepo;
        this.regionRepo = regionRepo;
    }
    async list(query) {
        const rows = await this.projectRepo.find({
            order: {
                updatedAt: 'DESC',
                id: 'DESC',
            },
        });
        let items = rows.map((row) => this.toItem(row));
        const name = this.getQueryValue(query.name)?.trim().toLowerCase();
        const policyType = this.getQueryValue(query.policyType)?.trim().toLowerCase();
        const enabled = this.getQueryValue(query.enabled);
        if (name) {
            items = items.filter((item) => item.name.toLowerCase().includes(name));
        }
        if (policyType) {
            items = items.filter((item) => (item.policyType ?? '').toLowerCase().includes(policyType));
        }
        if (enabled !== undefined) {
            items = items.filter((item) => String(item.enabled) === enabled);
        }
        const page = Math.max(Number(this.getQueryValue(query.page) ?? 1), 1);
        const pageSizeValue = this.getQueryValue(query.pageSize);
        const pageSize = Math.max(Number((pageSizeValue ?? items.length) || 10), 1);
        const start = (page - 1) * pageSize;
        return {
            items: items.slice(start, start + pageSize),
            total: items.length,
        };
    }
    async detail(id) {
        return this.toItem(await this.requireProject(id));
    }
    async create(input) {
        const entity = this.projectRepo.create({
            applicableObjects: this.normalizeRequiredText(input.applicableObjects, '适用对象不能为空'),
            basicDescription: (0, system_utils_1.toNullableString)(input.basicDescription),
            code: this.generateInternalCode(),
            enabled: this.normalizeEnabled(input.enabled, 1),
            name: this.normalizeRequiredText(input.name, '项目名称不能为空'),
            policyType: this.normalizeRequiredText(input.policyType, '政策类型不能为空'),
            remark: null,
            sortNum: 0,
        });
        return this.toItem(await this.projectRepo.save(entity));
    }
    async update(id, input) {
        const entity = await this.requireProject(id);
        if (input.name !== undefined) {
            entity.name = this.normalizeRequiredText(input.name, '项目名称不能为空');
        }
        if (input.policyType !== undefined) {
            entity.policyType = this.normalizeRequiredText(input.policyType, '政策类型不能为空');
        }
        if (input.applicableObjects !== undefined) {
            entity.applicableObjects = this.normalizeRequiredText(input.applicableObjects, '适用对象不能为空');
        }
        if (input.basicDescription !== undefined) {
            entity.basicDescription = (0, system_utils_1.toNullableString)(input.basicDescription);
        }
        if (input.enabled !== undefined) {
            entity.enabled = this.normalizeEnabled(input.enabled, entity.enabled);
        }
        const saved = await this.projectRepo.save(entity);
        await this.fileRepo.update({ projectId: saved.id }, { projectName: saved.name });
        return this.toItem(saved);
    }
    async setEnabled(id, enabled) {
        const entity = await this.requireProject(id);
        entity.enabled = this.normalizeEnabled(enabled, entity.enabled);
        return this.toItem(await this.projectRepo.save(entity));
    }
    async remove(id) {
        const entity = await this.requireProject(id);
        const fileCount = await this.fileRepo.count({ where: { projectId: entity.id } });
        if (fileCount > 0) {
            throw new common_1.BadRequestException('请先删除引用该项目的区域政策文件');
        }
        await this.projectRepo.delete({ id: entity.id });
    }
    async getProjectMaterialRequirementDetail(projectId) {
        await this.requireProject(projectId);
        const requirement = await this.projectMaterialRequirementRepo.findOne({
            order: { id: 'DESC' },
            where: { projectId: (0, system_utils_1.toStringId)(projectId) },
        });
        if (!requirement) {
            return {
                items: [],
                requirement: null,
            };
        }
        return this.toProjectMaterialRequirementDetail(requirement);
    }
    async saveProjectMaterialRequirement(projectId, input) {
        const project = await this.requireProject(projectId);
        const existed = await this.projectMaterialRequirementRepo.findOne({
            order: { id: 'DESC' },
            where: { projectId: project.id },
        });
        const entity = existed ??
            this.projectMaterialRequirementRepo.create({
                enabled: 1,
                projectId: project.id,
                version: 'v1',
            });
        entity.requirementName = this.normalizeRequiredText(input.requirementName ?? entity.requirementName ?? `${project.name}材料要求`, '材料要求名称不能为空');
        entity.description = (0, system_utils_1.toNullableString)(input.description);
        entity.version = this.normalizeRequiredText(input.version ?? entity.version ?? 'v1', '版本号不能为空');
        entity.enabled = this.normalizeEnabled(input.enabled, entity.enabled ?? 1);
        const saved = await this.projectMaterialRequirementRepo.save(entity);
        return this.toProjectMaterialRequirementDetail(saved);
    }
    async createProjectMaterialRequirementItem(input) {
        const requirement = await this.requireProjectMaterialRequirement(input.requirementId);
        const entity = this.projectMaterialRequirementItemRepo.create({
            requirementId: requirement.id,
        });
        this.assignProjectMaterialRequirementItem(entity, input);
        return this.toProjectMaterialRequirementItem(await this.projectMaterialRequirementItemRepo.save(entity));
    }
    async updateProjectMaterialRequirementItem(id, input) {
        const entity = await this.requireProjectMaterialRequirementItem(id);
        this.assignProjectMaterialRequirementItem(entity, input);
        return this.toProjectMaterialRequirementItem(await this.projectMaterialRequirementItemRepo.save(entity));
    }
    async deleteProjectMaterialRequirementItem(id) {
        const entity = await this.requireProjectMaterialRequirementItem(id);
        await this.projectMaterialRequirementItemRepo.delete({ id: entity.id });
    }
    async listDeclarationSchemes(projectId) {
        await this.requireProject(projectId);
        const rows = await this.declarationSchemeRepo.find({
            order: { updatedAt: 'DESC', id: 'DESC' },
            where: { projectId: (0, system_utils_1.toStringId)(projectId) },
        });
        return rows.map((row) => this.toDeclarationSchemeItem(row));
    }
    async saveDeclarationScheme(projectId, input) {
        const project = await this.requireProject(projectId);
        const regionId = await this.resolveSchemeRegionId(input.regionId);
        const presets = await this.resolveSchemePresets(input);
        const flowTemplate = presets.flow
            ? await this.freezeFlowNodeQualificationPresets(this.parseConfigJson(presets.flow.payloadJson, {}))
            : input.flowTemplate;
        if (flowTemplate !== undefined)
            this.validateFlowTemplate(flowTemplate);
        const entity = this.declarationSchemeRepo.create({
            capabilitiesJson: JSON.stringify(this.normalizeCapabilities(input.capabilities)),
            effectiveEndDate: this.normalizeOptionalDate(input.effectiveEndDate),
            effectiveStartDate: this.normalizeOptionalDate(input.effectiveStartDate),
            enterprisePresetId: null,
            enterprisePresetJson: null,
            flowPresetId: presets.flow?.id ?? null,
            flowTemplateJson: this.normalizeConfigJson(flowTemplate ?? this.defaultFlowTemplate(), '流程配置'),
            materialPresetId: presets.material?.id ?? null,
            materialRulesJson: presets.material?.payloadJson ?? this.normalizeConfigJson(input.materialRules ?? [], '材料规则'),
            projectId: project.id,
            qualificationPresetId: presets.qualification?.id ?? null,
            qualificationRulesJson: presets.qualification?.payloadJson ?? this.normalizeConfigJson(input.qualificationRules ?? { mode: 'all', rules: [] }, '资格规则'),
            regionId,
            schemeName: this.normalizeRequiredText(input.schemeName, '申报方案名称不能为空'),
            scorePresetId: presets.score?.id ?? null,
            scoreRulesJson: presets.score?.payloadJson ?? this.normalizeConfigJson(input.scoreRules ?? { passScore: 0, items: [] }, '评分规则'),
            status: 'draft',
            version: this.normalizeRequiredText(input.version ?? 'v1', '版本不能为空'),
        });
        return this.toDeclarationSchemeItem(await this.declarationSchemeRepo.save(entity));
    }
    async updateDeclarationScheme(id, input) {
        const entity = await this.requireDeclarationScheme(id);
        if (entity.status === 'published') {
            throw new common_1.BadRequestException('已发布方案不可直接修改，请新建版本后发布');
        }
        if (input.schemeName !== undefined)
            entity.schemeName = this.normalizeRequiredText(input.schemeName, '申报方案名称不能为空');
        if (input.version !== undefined)
            entity.version = this.normalizeRequiredText(input.version, '版本不能为空');
        if (input.regionId !== undefined)
            entity.regionId = await this.resolveSchemeRegionId(input.regionId);
        if (input.effectiveStartDate !== undefined)
            entity.effectiveStartDate = this.normalizeOptionalDate(input.effectiveStartDate);
        if (input.effectiveEndDate !== undefined)
            entity.effectiveEndDate = this.normalizeOptionalDate(input.effectiveEndDate);
        const presets = await this.resolveSchemePresets(input);
        if (input.qualificationPresetId !== undefined) {
            entity.qualificationPresetId = presets.qualification?.id ?? null;
            entity.qualificationRulesJson = presets.qualification?.payloadJson ?? this.normalizeConfigJson(input.qualificationRules ?? { mode: 'all', rules: [] }, '资格规则');
        }
        else if (input.qualificationRules !== undefined)
            entity.qualificationRulesJson = this.normalizeConfigJson(input.qualificationRules, '资格规则');
        if (input.materialPresetId !== undefined) {
            entity.materialPresetId = presets.material?.id ?? null;
            entity.materialRulesJson = presets.material?.payloadJson ?? this.normalizeConfigJson(input.materialRules ?? [], '材料规则');
        }
        else if (input.materialRules !== undefined)
            entity.materialRulesJson = this.normalizeConfigJson(input.materialRules, '材料规则');
        if (input.scorePresetId !== undefined) {
            entity.scorePresetId = presets.score?.id ?? null;
            entity.scoreRulesJson = presets.score?.payloadJson ?? this.normalizeConfigJson(input.scoreRules ?? { passScore: 0, items: [] }, '评分规则');
        }
        else if (input.scoreRules !== undefined)
            entity.scoreRulesJson = this.normalizeConfigJson(input.scoreRules, '评分规则');
        if (input.flowPresetId !== undefined) {
            const flowTemplate = presets.flow
                ? await this.freezeFlowNodeQualificationPresets(this.parseConfigJson(presets.flow.payloadJson, {}))
                : input.flowTemplate ?? this.defaultFlowTemplate();
            this.validateFlowTemplate(flowTemplate);
            entity.flowPresetId = presets.flow?.id ?? null;
            entity.flowTemplateJson = this.normalizeConfigJson(flowTemplate, '流程配置');
        }
        else if (input.flowTemplate !== undefined) {
            this.validateFlowTemplate(input.flowTemplate);
            entity.flowTemplateJson = this.normalizeConfigJson(input.flowTemplate, '流程配置');
        }
        if (input.capabilities !== undefined)
            entity.capabilitiesJson = JSON.stringify(this.normalizeCapabilities(input.capabilities));
        return this.toDeclarationSchemeItem(await this.declarationSchemeRepo.save(entity));
    }
    async publishDeclarationScheme(id) {
        const entity = await this.requireDeclarationScheme(id);
        const missing = [
            ['准入条件预设', entity.qualificationPresetId],
            ['材料清单预设', entity.materialPresetId],
            ['评分模型预设', entity.scorePresetId],
            ['流程模板预设', entity.flowPresetId],
        ].filter(([, value]) => !value).map(([label]) => label);
        if (missing.length > 0) {
            throw new common_1.BadRequestException(`发布前还需要配置：${missing.join('、')}`);
        }
        this.validateFlowTemplate(this.parseConfigJson(entity.flowTemplateJson, {}));
        return this.dataSource.transaction(async (manager) => {
            const schemes = await manager.find(declaration_scheme_entity_1.DeclarationSchemeEntity, {
                lock: { mode: 'pessimistic_write' },
                where: {
                    projectId: entity.projectId,
                    regionId: entity.regionId ?? (0, typeorm_2.IsNull)(),
                    status: 'published',
                },
            });
            if (schemes.length > 0) {
                await manager.update(declaration_scheme_entity_1.DeclarationSchemeEntity, schemes.map((item) => item.id), { status: 'draft' });
            }
            entity.status = 'published';
            return this.toDeclarationSchemeItem(await manager.save(declaration_scheme_entity_1.DeclarationSchemeEntity, entity));
        });
    }
    async requireDeclarationScheme(id) {
        const entity = await this.declarationSchemeRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!entity)
            throw new common_1.NotFoundException('申报方案不存在');
        return entity;
    }
    async resolveSchemePresets(input) {
        const [qualification, material, score, flow] = await Promise.all([
            this.resolvePreset(input.qualificationPresetId, 'qualification'),
            this.resolvePreset(input.materialPresetId, 'material'),
            this.resolvePreset(input.scorePresetId, 'score'),
            this.resolvePreset(input.flowPresetId, 'flow'),
        ]);
        return { qualification, material, score, flow };
    }
    async resolvePreset(id, presetType) {
        if (id === undefined || id === null || id === '')
            return null;
        const entity = await this.declarationPresetRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id), presetType, status: 'published' },
        });
        if (!entity)
            throw new common_1.BadRequestException('所选预设不存在或尚未发布');
        return entity;
    }
    normalizeCapabilities(value) {
        const capabilities = value ?? {};
        const gaoxinScore = capabilities.gaoxinScore === true;
        const exportPackage = capabilities.exportPackage === true;
        return {
            exportPackage,
            gaoxinScore,
            score: capabilities.score !== false,
        };
    }
    async resolveSchemeRegionId(value) {
        const regionId = (0, system_utils_1.toNullableString)(value);
        if (!regionId)
            return null;
        const region = await this.regionRepo.findOne({ where: { id: regionId, status: 1 } });
        if (!region)
            throw new common_1.BadRequestException('适用地区不存在或已停用');
        return String(region.id);
    }
    async freezeFlowNodeQualificationPresets(value) {
        if (!value || typeof value !== 'object' || Array.isArray(value))
            return value;
        const template = value;
        if (!Array.isArray(template.nodes))
            return value;
        const presetIds = [...new Set(template.nodes.flatMap((node) => {
                if (!node || typeof node !== 'object' || Array.isArray(node))
                    return [];
                const ids = node.qualificationPresetIds;
                return Array.isArray(ids)
                    ? ids.map((id) => String(id).trim()).filter(Boolean)
                    : [];
            }))];
        if (presetIds.length === 0)
            return value;
        const presets = await this.declarationPresetRepo.find({
            where: { id: (0, typeorm_2.In)(presetIds), presetType: 'qualification', status: 'published' },
        });
        const presetMap = new Map(presets.map((preset) => [String(preset.id), preset]));
        const missingIds = presetIds.filter((id) => !presetMap.has(id));
        if (missingIds.length > 0) {
            throw new common_1.BadRequestException(`节点准入条件预设不可用：${missingIds.join('、')}`);
        }
        return {
            ...template,
            nodes: template.nodes.map((node) => {
                if (!node || typeof node !== 'object' || Array.isArray(node))
                    return node;
                const item = node;
                const ids = Array.isArray(item.qualificationPresetIds)
                    ? item.qualificationPresetIds.map((id) => String(id).trim()).filter(Boolean)
                    : [];
                return {
                    ...item,
                    qualificationSnapshots: ids.map((id) => {
                        const preset = presetMap.get(id);
                        return {
                            name: preset.name,
                            rules: this.parseConfigJson(preset.payloadJson, { mode: 'all', rules: [] }),
                        };
                    }),
                };
            }),
        };
    }
    normalizeConfigJson(value, label) {
        if (!value || typeof value !== 'object')
            throw new common_1.BadRequestException(`${label}必须为对象或数组`);
        return JSON.stringify(value);
    }
    validateFlowTemplate(value) {
        const template = value;
        if (!template || typeof template !== 'object' || !Array.isArray(template.nodes) || template.nodes.length === 0) {
            throw new common_1.BadRequestException('流程模板至少需要配置一个节点');
        }
        const nodes = template.nodes;
        const names = new Set();
        nodes.forEach((node, index) => {
            const code = String(node.code ?? '').trim();
            const name = String(node.name ?? '').trim();
            const timeRule = node.timeRule;
            const startDate = typeof timeRule?.startDate === 'string' ? timeRule.startDate : '';
            const endDate = typeof timeRule?.endDate === 'string' ? timeRule.endDate : '';
            if (!code || !name)
                throw new common_1.BadRequestException(`第 ${index + 1} 个流程节点的编码和名称不能为空`);
            if (names.has(name))
                throw new common_1.BadRequestException('流程节点名称不能重复');
            names.add(name);
            if (timeRule?.mode !== 'date_range' || !this.isValidFlowDate(startDate) || !this.isValidFlowDate(endDate)) {
                throw new common_1.BadRequestException(`节点“${name}”必须配置有效的开始日期和截止日期`);
            }
            if (this.parseFlowDate(startDate).getTime() > this.parseFlowDate(endDate, true).getTime()) {
                throw new common_1.BadRequestException(`节点“${name}”的开始日期不能晚于截止日期`);
            }
        });
        const endNodes = nodes.filter((node) => node.type === 'end');
        if (endNodes.length !== 1 || nodes.at(-1)?.type !== 'end') {
            throw new common_1.BadRequestException('流程必须且只能有一个结束节点，并且结束节点必须位于最后');
        }
    }
    isValidFlowDate(value) {
        return (0, flow_date_util_1.parseFlowDate)(value) !== null;
    }
    parseFlowDate(value, endOfDay = false) {
        return (0, flow_date_util_1.parseFlowDate)(value, endOfDay);
    }
    normalizeOptionalDate(value) {
        const text = (0, system_utils_1.toNullableString)(value);
        if (!text)
            return null;
        const date = new Date(text);
        if (Number.isNaN(date.valueOf()))
            throw new common_1.BadRequestException('生效日期格式不正确');
        return date;
    }
    defaultFlowTemplate() {
        return {
            nodes: [
                { code: 'precheck', name: '预检', type: 'auto', timeRule: { mode: 'date_range' } },
                { code: 'enterprise_submit', name: '企业提交', role: 'enterprise', type: 'auto', timeRule: { mode: 'date_range' } },
                { code: 'review', name: '审核', role: 'consultant', type: 'auto', timeRule: { mode: 'date_range' } },
                { code: 'completed', name: '完成', type: 'end', timeRule: { mode: 'date_range' } },
            ],
        };
    }
    toDeclarationSchemeItem(row) {
        return {
            capabilities: this.normalizeCapabilities(this.parseConfigJson(row.capabilitiesJson, {})),
            effectiveEndDate: row.effectiveEndDate ? row.effectiveEndDate.toISOString().slice(0, 10) : null,
            effectiveStartDate: row.effectiveStartDate ? row.effectiveStartDate.toISOString().slice(0, 10) : null,
            flowTemplate: this.parseConfigJson(row.flowTemplateJson, { nodes: [] }),
            flowPresetId: row.flowPresetId ? String(row.flowPresetId) : null,
            id: String(row.id),
            materialRules: this.parseConfigJson(row.materialRulesJson, []),
            materialPresetId: row.materialPresetId ? String(row.materialPresetId) : null,
            projectId: String(row.projectId),
            qualificationRules: this.parseConfigJson(row.qualificationRulesJson, { mode: 'all', rules: [] }),
            qualificationPresetId: row.qualificationPresetId ? String(row.qualificationPresetId) : null,
            regionId: row.regionId ? String(row.regionId) : null,
            schemeName: row.schemeName,
            scoreRules: this.parseConfigJson(row.scoreRulesJson, { passScore: 0, items: [] }),
            scorePresetId: row.scorePresetId ? String(row.scorePresetId) : null,
            status: row.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
            version: row.version,
        };
    }
    parseConfigJson(value, fallback) {
        if (!value)
            return fallback;
        try {
            return JSON.parse(value);
        }
        catch {
            return fallback;
        }
    }
    async requireProject(id) {
        const entity = await this.projectRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!entity) {
            throw new common_1.NotFoundException('统一政策项目不存在');
        }
        return entity;
    }
    async requireProjectMaterialRequirement(id) {
        if (!id) {
            throw new common_1.BadRequestException('材料要求 ID 不能为空');
        }
        const entity = await this.projectMaterialRequirementRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!entity) {
            throw new common_1.NotFoundException('项目材料要求不存在');
        }
        return entity;
    }
    async requireProjectMaterialRequirementItem(id) {
        const entity = await this.projectMaterialRequirementItemRepo.findOne({
            where: { id: (0, system_utils_1.toStringId)(id) },
        });
        if (!entity) {
            throw new common_1.NotFoundException('项目材料要求项不存在');
        }
        return entity;
    }
    getQueryValue(value) {
        return Array.isArray(value) ? value[0] : value;
    }
    normalizeRequiredText(value, message) {
        const normalized = value?.trim();
        if (!normalized) {
            throw new common_1.BadRequestException(message);
        }
        return normalized;
    }
    normalizeEnabled(value, fallback) {
        const enabled = (0, system_utils_1.toNumber)(value, fallback);
        if (enabled !== 0 && enabled !== 1) {
            throw new common_1.BadRequestException('启用状态不合法');
        }
        return enabled;
    }
    normalizeJsonText(value) {
        const normalized = (0, system_utils_1.toNullableString)(value);
        if (!normalized) {
            return null;
        }
        try {
            JSON.parse(normalized);
        }
        catch {
            throw new common_1.BadRequestException('JSON 字段格式不合法');
        }
        return normalized;
    }
    assignProjectMaterialRequirementItem(entity, input) {
        entity.moduleKey = this.normalizeRequiredText(input.moduleKey, '资料模块不能为空');
        entity.tabKey = this.normalizeRequiredText(input.tabKey, '资料子模块不能为空');
        entity.itemName = this.normalizeRequiredText(input.itemName, '材料名称不能为空');
        entity.requirementDesc = (0, system_utils_1.toNullableString)(input.requirementDesc);
        entity.requiredCount = Math.max((0, system_utils_1.toNumber)(input.requiredCount, 1), 1);
        entity.requiredYears = this.normalizeJsonText(input.requiredYears);
        entity.requiredFields = this.normalizeJsonText(input.requiredFields);
        entity.attachmentRequired = this.normalizeEnabled(input.attachmentRequired, entity.attachmentRequired ?? 0);
        entity.isRequired = this.normalizeEnabled(input.isRequired, entity.isRequired ?? 1);
        entity.scoreWeight = Math.max(Number(input.scoreWeight ?? entity.scoreWeight ?? 1), 0);
        entity.sortOrder = (0, system_utils_1.toNumber)(input.sortOrder, entity.sortOrder ?? 0);
        entity.enabled = this.normalizeEnabled(input.enabled, entity.enabled ?? 1);
    }
    generateInternalCode() {
        return `POLICY_PROJECT_${Date.now()}_${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    }
    toItem(row) {
        return {
            applicableObjects: row.applicableObjects,
            basicDescription: row.basicDescription,
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            enabled: row.enabled,
            id: String(row.id),
            name: row.name,
            policyType: row.policyType,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
    async toProjectMaterialRequirementDetail(requirement) {
        const items = await this.projectMaterialRequirementItemRepo.find({
            order: {
                sortOrder: 'ASC',
                id: 'ASC',
            },
            where: {
                requirementId: requirement.id,
            },
        });
        return {
            items: items.map((item) => this.toProjectMaterialRequirementItem(item)),
            requirement: this.toProjectMaterialRequirement(requirement),
        };
    }
    toProjectMaterialRequirement(row) {
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            description: row.description,
            enabled: row.enabled,
            id: String(row.id),
            projectId: String(row.projectId),
            requirementName: row.requirementName,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
            version: row.version,
        };
    }
    toProjectMaterialRequirementItem(row) {
        return {
            attachmentRequired: row.attachmentRequired,
            enabled: row.enabled,
            id: String(row.id),
            isRequired: row.isRequired,
            itemName: row.itemName,
            moduleKey: row.moduleKey,
            requirementDesc: row.requirementDesc,
            requirementId: String(row.requirementId),
            requiredCount: row.requiredCount,
            requiredFields: row.requiredFields,
            requiredYears: row.requiredYears,
            scoreWeight: Number(row.scoreWeight),
            sortOrder: row.sortOrder,
            tabKey: row.tabKey,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
        };
    }
};
exports.PolicyProjectService = PolicyProjectService;
exports.PolicyProjectService = PolicyProjectService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(policy_project_entity_1.PolicyProjectEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(declaration_scheme_entity_1.DeclarationSchemeEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(declaration_preset_entity_1.DeclarationPresetEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(project_material_requirement_entity_1.ProjectMaterialRequirementEntity)),
    __param(5, (0, typeorm_1.InjectRepository)(project_material_requirement_item_entity_1.ProjectMaterialRequirementItemEntity)),
    __param(6, (0, typeorm_1.InjectRepository)(region_policy_file_entity_1.RegionPolicyFileEntity)),
    __param(7, (0, typeorm_1.InjectRepository)(region_entity_1.RegionEntity)),
    __metadata("design:paramtypes", [typeorm_2.DataSource,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], PolicyProjectService);
