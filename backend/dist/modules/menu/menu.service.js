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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuService = void 0;
const common_1 = require("@nestjs/common");
const portal_type_1 = require("../../common/types/portal-type");
const menu_repository_1 = require("../../infrastructure/database/repositories/menu.repository");
const auth_service_1 = require("../auth/auth.service");
let MenuService = class MenuService {
    constructor(authService, menuRepository) {
        this.authService = authService;
        this.menuRepository = menuRepository;
    }
    async getMenus(user) {
        const portal = user.portal ?? portal_type_1.DEFAULT_PORTAL_TYPE;
        const appCode = user.appCode;
        const rows = await this.menuRepository.findAll(portal, appCode);
        const tree = this.buildTree(rows);
        const permissions = await this.authService.getAccessCodesByUserId(user.id, portal, appCode);
        return this.filterTreeByPermissions(tree, permissions);
    }
    buildTree(rows) {
        const nodeMap = new Map();
        rows.forEach((row) => {
            nodeMap.set(String(row.id), {
                authCode: row.authCode ?? undefined,
                children: [],
                component: row.component ?? undefined,
                id: String(row.id),
                meta: {
                    hideInMenu: this.isHiddenDetailRoute(row),
                    icon: row.icon ?? undefined,
                    order: row.orderNum,
                    title: row.title,
                },
                name: row.name,
                parentId: row.parentId,
                path: row.path,
                redirect: row.redirectPath ?? undefined,
                status: row.status,
                type: row.menuType ?? 'menu',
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
        const sortAndNormalize = (list) => list
            .slice()
            .sort((left, right) => (left.meta.order ?? 0) - (right.meta.order ?? 0) ||
            left.id.localeCompare(right.id))
            .map(({ parentId, children, ...node }) => ({
            ...node,
            ...(children && children.length > 0
                ? { children: sortAndNormalize(children) }
                : {}),
        }));
        return sortAndNormalize(roots);
    }
    filterTreeByPermissions(list, permissions) {
        const allowedCodes = new Set(permissions);
        const walk = (node) => {
            if (node.status !== 1 || node.type === 'button') {
                return null;
            }
            const children = node.children
                ?.map(walk)
                .filter((item) => Boolean(item));
            const isAllowed = !node.authCode ||
                allowedCodes.has(node.authCode) ||
                (node.type === 'catalog' && Boolean(children?.length));
            if (!isAllowed && (!children || children.length === 0)) {
                return null;
            }
            return {
                ...node,
                ...(children && children.length > 0 ? { children } : {}),
            };
        };
        return list
            .map(walk)
            .filter((item) => Boolean(item));
    }
    isHiddenDetailRoute(row) {
        return row.path.includes(':enterpriseId') ||
            (row.portalType === 'client' &&
                (row.name.endsWith('Detail') || row.path.includes('/detail/')))
            ? true
            : undefined;
    }
};
exports.MenuService = MenuService;
exports.MenuService = MenuService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        menu_repository_1.MenuRepository])
], MenuService);
