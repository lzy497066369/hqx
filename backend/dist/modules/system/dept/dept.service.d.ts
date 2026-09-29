import { Repository } from 'typeorm';
import { DeptEntity } from '../../../infrastructure/database/entities/dept.entity';
import { UserEntity } from '../../../infrastructure/database/entities/user.entity';
import { DeptInput } from './dto';
type DeptItem = {
    children?: DeptItem[];
    createTime: string;
    id: string;
    name: string;
    parentId: string | null;
    remark: string | null;
    sortNum: number;
    status: number;
    updateTime: string;
};
export declare class SystemDeptService {
    private readonly deptRepo;
    private readonly userRepo;
    constructor(deptRepo: Repository<DeptEntity>, userRepo: Repository<UserEntity>);
    list(): Promise<DeptItem[]>;
    create(input: DeptInput): Promise<DeptItem>;
    update(id: string, input: DeptInput): Promise<DeptItem>;
    remove(id: string): Promise<void>;
    private resolveParentId;
    private assertNotDescendantParent;
    private toItem;
}
export {};
