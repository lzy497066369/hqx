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
exports.DeclarationPresetService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const date_util_1 = require("../../../common/utils/date.util");
const flow_date_util_1 = require("../../../common/utils/flow-date.util");
const declaration_preset_entity_1 = require("../../../infrastructure/database/entities/declaration-preset.entity");
const system_utils_1 = require("../../system/shared/system.utils");
const PRESET_TYPES = [
    'enterprise',
    'qualification',
    'material',
    'score',
    'flow',
];
let DeclarationPresetService = class DeclarationPresetService {
    constructor(presetRepo) {
        this.presetRepo = presetRepo;
    }
    async list(type) {
        const presetType = type ? this.normalizeType(type) : undefined;
        const rows = await this.presetRepo.find({
            order: { updatedAt: 'DESC', id: 'DESC' },
            ...(presetType ? { where: { presetType } } : {}),
        });
        return rows.map((row) => this.toItem(row));
    }
    async create(input) {
        const presetType = this.normalizeType(input.presetType);
        this.validatePayload(presetType, input.payload);
        const entity = this.presetRepo.create({
            description: (0, system_utils_1.toNullableString)(input.description),
            name: this.normalizeName(input.name),
            payloadJson: this.normalizePayload(input.payload),
            presetType,
            status: 'draft',
            version: this.normalizeVersion(input.version),
        });
        return this.toItem(await this.presetRepo.save(entity));
    }
    async update(id, input) {
        const entity = await this.requirePreset(id);
        if (entity.status === 'published') {
            throw new common_1.BadRequestException('已发布预设不可直接修改，请新建版本后再发布');
        }
        if (input.name !== undefined)
            entity.name = this.normalizeName(input.name);
        if (input.version !== undefined)
            entity.version = this.normalizeVersion(input.version);
        if (input.description !== undefined)
            entity.description = (0, system_utils_1.toNullableString)(input.description);
        if (input.payload !== undefined) {
            this.validatePayload(entity.presetType, input.payload);
            entity.payloadJson = this.normalizePayload(input.payload);
        }
        return this.toItem(await this.presetRepo.save(entity));
    }
    async publish(id) {
        const entity = await this.requirePreset(id);
        this.validatePayload(entity.presetType, this.parsePayload(entity.payloadJson));
        const published = await this.presetRepo.find({
            where: { name: entity.name, presetType: entity.presetType, status: 'published' },
        });
        await Promise.all(published.map((item) => {
            item.status = 'draft';
            return this.presetRepo.save(item);
        }));
        entity.status = 'published';
        return this.toItem(await this.presetRepo.save(entity));
    }
    normalizeName(value) {
        const name = String(value ?? '').trim();
        if (!name)
            throw new common_1.BadRequestException('预设名称不能为空');
        return name;
    }
    normalizePayload(value) {
        if (!value || typeof value !== 'object') {
            throw new common_1.BadRequestException('预设内容不能为空');
        }
        return JSON.stringify(value);
    }
    validatePayload(presetType, value) {
        if (!value || typeof value !== 'object') {
            throw new common_1.BadRequestException('预设内容不能为空');
        }
        if (presetType === 'qualification') {
            this.validateQualificationPayload(value);
            return;
        }
        if (presetType === 'material') {
            this.validateMaterialPayload(value);
            return;
        }
        if (presetType === 'score') {
            this.validateScorePayload(value);
            return;
        }
        if (presetType !== 'flow')
            return;
        const template = value;
        if (!template || typeof template !== 'object' || !Array.isArray(template.nodes) || template.nodes.length === 0) {
            throw new common_1.BadRequestException('流程模板至少需要配置一个节点');
        }
        const names = new Set();
        const nodes = template.nodes;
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
            if (timeRule?.mode !== 'date_range' || !this.isValidDate(startDate) || !this.isValidDate(endDate)) {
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
    validateQualificationPayload(value) {
        if (Array.isArray(value) || !value || typeof value !== 'object') {
            throw new common_1.BadRequestException('准入条件必须包含规则对象');
        }
        const config = value;
        if (!['all', 'any'].includes(String(config.mode ?? 'all')) || !Array.isArray(config.rules)) {
            throw new common_1.BadRequestException('准入条件的模式或规则格式不正确');
        }
        config.rules.forEach((rule) => {
            if (!rule || typeof rule !== 'object')
                throw new common_1.BadRequestException('准入条件规则格式不正确');
            const item = rule;
            if (item.type === 'certificate_exists') {
                if (!String(item.certificateType ?? '').trim()) {
                    throw new common_1.BadRequestException('证书准入条件必须选择证书类型');
                }
                return;
            }
            if (item.type === 'certificate') {
                if (!String(item.code ?? item.name ?? '').trim()) {
                    throw new common_1.BadRequestException('证书准入条件必须填写证书信息');
                }
                return;
            }
            if (item.type !== 'metric' ||
                !String(item.key ?? '').trim() ||
                !['eq', 'gt', 'gte', 'lt', 'lte'].includes(String(item.operator ?? '')) ||
                !Number.isFinite(Number(item.value))) {
                throw new common_1.BadRequestException('指标准入条件格式不正确');
            }
        });
    }
    validateMaterialPayload(value) {
        if (!Array.isArray(value))
            throw new common_1.BadRequestException('材料清单必须为数组');
        value.forEach((rule) => {
            if (!rule || typeof rule !== 'object')
                throw new common_1.BadRequestException('材料规则格式不正确');
            const item = rule;
            if (!String(item.itemName ?? '').trim() ||
                !String(item.moduleKey ?? '').trim() ||
                !String(item.tabKey ?? '').trim() ||
                !Number.isFinite(Number(item.requiredCount ?? 1)) ||
                Number(item.requiredCount ?? 1) < 1) {
                throw new common_1.BadRequestException('材料规则缺少名称、资料位置或有效数量');
            }
        });
    }
    validateScorePayload(value) {
        if (Array.isArray(value) || !value || typeof value !== 'object') {
            throw new common_1.BadRequestException('评分模型必须包含规则对象');
        }
        const config = value;
        if (!Array.isArray(config.items) || !Number.isFinite(Number(config.passScore)) || Number(config.passScore) < 0) {
            throw new common_1.BadRequestException('评分模型的通过分或规则格式不正确');
        }
        config.items.forEach((rule) => {
            if (!rule || typeof rule !== 'object')
                throw new common_1.BadRequestException('评分规则格式不正确');
            const item = rule;
            if (!String(item.label ?? '').trim() ||
                !String(item.source ?? '').trim() ||
                !['fixed', 'ladder', 'ratio', 'threshold'].includes(String(item.method ?? '')) ||
                !Number.isFinite(Number(item.maxScore)) ||
                Number(item.maxScore) < 0) {
                throw new common_1.BadRequestException('评分规则缺少名称、来源、方法或有效分值');
            }
        });
    }
    isValidDate(value) {
        return (0, flow_date_util_1.parseFlowDate)(value) !== null;
    }
    parseFlowDate(value, endOfDay = false) {
        return (0, flow_date_util_1.parseFlowDate)(value, endOfDay);
    }
    normalizeType(value) {
        const type = String(value ?? '').trim();
        if (!PRESET_TYPES.includes(type))
            throw new common_1.BadRequestException('预设类型不合法');
        return type;
    }
    normalizeVersion(value) {
        const version = String(value ?? 'v1').trim();
        if (!version)
            throw new common_1.BadRequestException('预设版本不能为空');
        return version;
    }
    async requirePreset(id) {
        const entity = await this.presetRepo.findOne({ where: { id: (0, system_utils_1.toStringId)(id) } });
        if (!entity)
            throw new common_1.NotFoundException('申报预设不存在');
        return entity;
    }
    toItem(row) {
        return {
            createTime: (0, date_util_1.formatDateTimeInBjt)(row.createdAt),
            description: row.description,
            id: String(row.id),
            name: row.name,
            payload: this.parsePayload(row.payloadJson),
            presetType: row.presetType,
            status: row.status,
            updateTime: (0, date_util_1.formatDateTimeInBjt)(row.updatedAt),
            version: row.version,
        };
    }
    parsePayload(value) {
        try {
            return JSON.parse(value);
        }
        catch {
            return {};
        }
    }
};
exports.DeclarationPresetService = DeclarationPresetService;
exports.DeclarationPresetService = DeclarationPresetService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(declaration_preset_entity_1.DeclarationPresetEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], DeclarationPresetService);
