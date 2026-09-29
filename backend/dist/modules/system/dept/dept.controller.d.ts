import { DeptInput } from './dto';
import { SystemDeptService } from './dept.service';
export declare class SystemDeptController {
    private readonly deptService;
    constructor(deptService: SystemDeptService);
    list(): Promise<unknown>;
    create(body: DeptInput): Promise<unknown>;
    update(id: string, body: DeptInput): Promise<unknown>;
    remove(id: string): Promise<null>;
}
