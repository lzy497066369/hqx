import { EnterpriseTeacherInput } from './dto';
import { EnterpriseTeacherService } from './teacher.service';
export declare class EnterpriseTeacherController {
    private readonly teacherService;
    constructor(teacherService: EnterpriseTeacherService);
    candidates(): Promise<unknown>;
    list(query: Record<string, string | string[] | undefined>): Promise<unknown>;
    detail(id: string): Promise<unknown>;
    create(body: EnterpriseTeacherInput): Promise<unknown>;
    update(id: string, body: EnterpriseTeacherInput): Promise<unknown>;
    remove(id: string): Promise<null>;
}
