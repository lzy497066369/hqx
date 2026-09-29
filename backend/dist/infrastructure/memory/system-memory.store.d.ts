type BaseRecord = {
    createTime: string;
    id: string;
    updateTime: string;
};
export type DeptRecord = BaseRecord & {
    name: string;
    parentId: string | null;
    remark: string;
    status: 0 | 1;
};
export type RoleRecord = BaseRecord & {
    code: string;
    name: string;
    permissions: string[];
    remark: string;
    status: 0 | 1;
};
export type UserRecord = BaseRecord & {
    deptId: string;
    deptName: string;
    homePath: string;
    name: string;
    remark: string;
    status: 0 | 1;
};
export type MenuRecord = BaseRecord & {
    authCode: string;
    children?: MenuRecord[];
    component: string | null;
    meta: {
        icon: string;
        title: string;
    };
    name: string;
    orderNum: number;
    parentId: string | null;
    path: string;
    redirect: string | null;
    status: 0 | 1;
    type: 'catalog' | 'menu' | 'button';
};
export declare class SystemMemoryStore {
    private nextId;
    private readonly depts;
    private readonly roles;
    private readonly users;
    private readonly menus;
    private createId;
    listDepts(): DeptRecord[];
    listRoles(): RoleRecord[];
    listUsers(): UserRecord[];
    listMenus(): MenuRecord[];
    getDeptById(id: string): DeptRecord | null;
    getRoleById(id: string): RoleRecord | null;
    getUserById(id: string): UserRecord | null;
    getMenuById(id: string): MenuRecord | null;
    createDept(input: Omit<DeptRecord, keyof BaseRecord>): DeptRecord;
    updateDept(id: string, input: Partial<Omit<DeptRecord, keyof BaseRecord>>): DeptRecord | null;
    deleteDept(id: string): boolean;
    createRole(input: Omit<RoleRecord, keyof BaseRecord>): RoleRecord;
    updateRole(id: string, input: Partial<Omit<RoleRecord, keyof BaseRecord>>): RoleRecord | null;
    deleteRole(id: string): boolean;
    createUser(input: Omit<UserRecord, keyof BaseRecord>): UserRecord;
    updateUser(id: string, input: Partial<Omit<UserRecord, keyof BaseRecord>>): UserRecord | null;
    deleteUser(id: string): boolean;
    createMenu(input: Omit<MenuRecord, keyof BaseRecord | 'children'>): MenuRecord;
    updateMenu(id: string, input: Partial<Omit<MenuRecord, keyof BaseRecord>>): MenuRecord | null;
    deleteMenu(id: string): boolean;
}
export {};
