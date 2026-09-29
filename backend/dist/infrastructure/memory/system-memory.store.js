"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemMemoryStore = void 0;
const common_1 = require("@nestjs/common");
function createNow() {
    return new Date().toISOString();
}
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
let SystemMemoryStore = class SystemMemoryStore {
    constructor() {
        this.nextId = 1000;
        this.depts = [
            {
                createTime: createNow(),
                id: '1',
                name: '总部',
                parentId: null,
                remark: '默认部门',
                status: 1,
                updateTime: createNow(),
            },
        ];
        this.roles = [
            {
                code: 'admin',
                createTime: createNow(),
                id: '1',
                name: '系统管理员',
                permissions: ['admin'],
                remark: '默认管理员角色',
                status: 1,
                updateTime: createNow(),
            },
        ];
        this.users = [
            {
                createTime: createNow(),
                deptId: '1',
                deptName: '总部',
                homePath: '/Dashboard/Workspace',
                id: '1',
                name: '系统管理员',
                remark: '默认管理员用户',
                status: 1,
                updateTime: createNow(),
            },
        ];
        this.menus = [
            {
                authCode: '',
                children: [],
                component: null,
                createTime: createNow(),
                id: '1',
                meta: {
                    icon: 'lucide:layout-dashboard',
                    title: 'page.dashboard.title',
                },
                name: 'dashboard',
                orderNum: 1,
                parentId: null,
                path: '/Dashboard',
                redirect: '/Dashboard/Workspace',
                status: 1,
                type: 'catalog',
                updateTime: createNow(),
            },
            {
                authCode: '',
                children: [],
                component: 'dashboard/workspace/index',
                createTime: createNow(),
                id: '2',
                meta: {
                    icon: 'carbon:workspace',
                    title: 'page.dashboard.workspace',
                },
                name: 'dashboard-workspace',
                orderNum: 1,
                parentId: '1',
                path: '/Dashboard/Workspace',
                redirect: null,
                status: 1,
                type: 'menu',
                updateTime: createNow(),
            },
            {
                authCode: '',
                children: [],
                component: 'dashboard/analytics/index',
                createTime: createNow(),
                id: '3',
                meta: {
                    icon: 'lucide:area-chart',
                    title: 'page.dashboard.analytics',
                },
                name: 'dashboard-analytics',
                orderNum: 2,
                parentId: '1',
                path: '/Dashboard/Analytics',
                redirect: null,
                status: 1,
                type: 'menu',
                updateTime: createNow(),
            },
            {
                authCode: 'AC_100100',
                children: [],
                component: null,
                createTime: createNow(),
                id: '4',
                meta: {
                    icon: 'lucide:users',
                    title: 'system.name',
                },
                name: 'system',
                orderNum: 2,
                parentId: null,
                path: '/system',
                redirect: '/system/user',
                status: 1,
                type: 'catalog',
                updateTime: createNow(),
            },
            {
                authCode: 'AC_100100',
                children: [],
                component: 'system/user/list',
                createTime: createNow(),
                id: '5',
                meta: {
                    icon: '',
                    title: 'system.user.name',
                },
                name: 'system-user',
                orderNum: 1,
                parentId: '3',
                path: 'user',
                redirect: null,
                status: 1,
                type: 'menu',
                updateTime: createNow(),
            },
            {
                authCode: 'AC_100100',
                children: [],
                component: 'system/role/list',
                createTime: createNow(),
                id: '6',
                meta: {
                    icon: '',
                    title: 'system.role.name',
                },
                name: 'system-role',
                orderNum: 2,
                parentId: '3',
                path: 'role',
                redirect: null,
                status: 1,
                type: 'menu',
                updateTime: createNow(),
            },
            {
                authCode: 'AC_100100',
                children: [],
                component: 'system/menu/list',
                createTime: createNow(),
                id: '7',
                meta: {
                    icon: '',
                    title: 'system.menu.name',
                },
                name: 'system-menu',
                orderNum: 3,
                parentId: '3',
                path: 'menu',
                redirect: null,
                status: 1,
                type: 'menu',
                updateTime: createNow(),
            },
            {
                authCode: 'AC_100100',
                children: [],
                component: 'system/dept/list',
                createTime: createNow(),
                id: '8',
                meta: {
                    icon: '',
                    title: 'system.dept.name',
                },
                name: 'system-dept',
                orderNum: 4,
                parentId: '3',
                path: 'dept',
                redirect: null,
                status: 1,
                type: 'menu',
                updateTime: createNow(),
            },
        ];
    }
    createId() {
        this.nextId += 1;
        return String(this.nextId);
    }
    listDepts() {
        return clone(this.depts);
    }
    listRoles() {
        return clone(this.roles);
    }
    listUsers() {
        return clone(this.users);
    }
    listMenus() {
        return clone(this.menus);
    }
    getDeptById(id) {
        return this.depts.find((item) => item.id === id) ?? null;
    }
    getRoleById(id) {
        return this.roles.find((item) => item.id === id) ?? null;
    }
    getUserById(id) {
        return this.users.find((item) => item.id === id) ?? null;
    }
    getMenuById(id) {
        return this.menus.find((item) => item.id === id) ?? null;
    }
    createDept(input) {
        const now = createNow();
        const dept = {
            ...input,
            createTime: now,
            id: this.createId(),
            updateTime: now,
        };
        this.depts.push(dept);
        return clone(dept);
    }
    updateDept(id, input) {
        const target = this.getDeptById(id);
        if (!target)
            return null;
        Object.assign(target, input, { updateTime: createNow() });
        return clone(target);
    }
    deleteDept(id) {
        const index = this.depts.findIndex((item) => item.id === id);
        if (index < 0)
            return false;
        this.depts.splice(index, 1);
        return true;
    }
    createRole(input) {
        const now = createNow();
        const role = {
            ...input,
            createTime: now,
            id: this.createId(),
            updateTime: now,
        };
        this.roles.push(role);
        return clone(role);
    }
    updateRole(id, input) {
        const target = this.getRoleById(id);
        if (!target)
            return null;
        Object.assign(target, input, { updateTime: createNow() });
        return clone(target);
    }
    deleteRole(id) {
        const index = this.roles.findIndex((item) => item.id === id);
        if (index < 0)
            return false;
        this.roles.splice(index, 1);
        return true;
    }
    createUser(input) {
        const now = createNow();
        const user = {
            ...input,
            createTime: now,
            id: this.createId(),
            updateTime: now,
        };
        this.users.push(user);
        return clone(user);
    }
    updateUser(id, input) {
        const target = this.getUserById(id);
        if (!target)
            return null;
        Object.assign(target, input, { updateTime: createNow() });
        return clone(target);
    }
    deleteUser(id) {
        const index = this.users.findIndex((item) => item.id === id);
        if (index < 0)
            return false;
        this.users.splice(index, 1);
        return true;
    }
    createMenu(input) {
        const now = createNow();
        const menu = {
            ...input,
            children: [],
            createTime: now,
            id: this.createId(),
            updateTime: now,
        };
        this.menus.push(menu);
        return clone(menu);
    }
    updateMenu(id, input) {
        const target = this.getMenuById(id);
        if (!target)
            return null;
        Object.assign(target, input, { updateTime: createNow() });
        return clone(target);
    }
    deleteMenu(id) {
        const index = this.menus.findIndex((item) => item.id === id);
        if (index < 0)
            return false;
        this.menus.splice(index, 1);
        return true;
    }
};
exports.SystemMemoryStore = SystemMemoryStore;
exports.SystemMemoryStore = SystemMemoryStore = __decorate([
    (0, common_1.Injectable)()
], SystemMemoryStore);
