import { Repository } from 'typeorm';
import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { EnterpriseEntity } from '../../../infrastructure/database/entities/enterprise.entity';
import { EnterpriseTeacherEntity } from '../../../infrastructure/database/entities/enterprise-teacher.entity';
import { UserEntity } from '../../../infrastructure/database/entities/user.entity';
import { EnterpriseTeacherInput } from './dto';
type EnterpriseTeacherItem = {
    createTime: string;
    email: null | string;
    enterpriseId: string;
    enterpriseName: string;
    id: string;
    name: string;
    phone: null | string;
    remark: null | string;
    status: number;
    teacherUserId: string;
    updateTime: string;
    username: string;
};
type TeacherCandidateItem = {
    id: string;
    name: string;
    username: string;
};
export declare class EnterpriseTeacherService {
    private readonly teacherRepo;
    private readonly enterpriseRepo;
    private readonly userRepo;
    constructor(teacherRepo: Repository<EnterpriseTeacherEntity>, enterpriseRepo: Repository<EnterpriseEntity>, userRepo: Repository<UserEntity>);
    candidates(): Promise<TeacherCandidateItem[]>;
    list(query: Record<string, string | string[] | undefined>): Promise<{
        items: EnterpriseTeacherItem[];
        total: number;
    }>;
    detail(id: string): Promise<EnterpriseTeacherItem>;
    create(input: EnterpriseTeacherInput): Promise<EnterpriseTeacherItem>;
    update(id: string, input: EnterpriseTeacherInput): Promise<EnterpriseTeacherItem>;
    remove(id: string): Promise<void>;
    ensureDefaultTeacherForEnterprise(enterpriseId: string, creator?: CurrentUser): Promise<void>;
    private requireEnterprise;
    private requireTeacherBinding;
    private requireTeacherUser;
    private ensureEnterpriseAvailable;
    private getDefaultTeacherUserId;
    private canBindAsTeacher;
    private getQueryValue;
    private normalizeStatus;
    private toItem;
}
export {};
