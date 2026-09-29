import { Repository } from 'typeorm';
import { EnterpriseOwnerEntity } from '../../../infrastructure/database/entities/enterprise-owner.entity';
import { EnterpriseTeacherEntity } from '../../../infrastructure/database/entities/enterprise-teacher.entity';
import { EnterpriseUserEntity } from '../../../infrastructure/database/entities/enterprise-user.entity';
import { EnterpriseProfileService } from '../profile/profile.service';
export declare class EnterpriseClientService {
    private readonly ownerRepo;
    private readonly userRepo;
    private readonly teacherRepo;
    private readonly profileService;
    constructor(ownerRepo: Repository<EnterpriseOwnerEntity>, userRepo: Repository<EnterpriseUserEntity>, teacherRepo: Repository<EnterpriseTeacherEntity>, profileService: EnterpriseProfileService);
    getCurrentEnterprise(userId: number): Promise<unknown>;
}
