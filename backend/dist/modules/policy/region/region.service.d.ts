import { Repository } from 'typeorm';
import type { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { RegionEntity } from '../../../infrastructure/database/entities/region.entity';
import { RegionPolicyFileEntity } from '../../../infrastructure/database/entities/region-policy-file.entity';
import { UserEntity } from '../../../infrastructure/database/entities/user.entity';
import { RegionAccessService } from '../shared/region-access.service';
import { RegionInput } from './dto';
type RegionLevel = 'province' | 'city' | 'district';
type RegionItem = {
    children?: RegionItem[];
    createTime: string;
    id: string;
    leaderName: string | null;
    leaderUserId: string | null;
    level: RegionLevel;
    name: string;
    parentId: string | null;
    remark: string | null;
    sortNum: number;
    status: number;
    updateTime: string;
};
type RegionTreeItem = RegionItem & {
    children?: RegionTreeItem[];
};
export declare class PolicyRegionService {
    private readonly regionRepo;
    private readonly fileRepo;
    private readonly userRepo;
    private readonly regionAccessService;
    constructor(regionRepo: Repository<RegionEntity>, fileRepo: Repository<RegionPolicyFileEntity>, userRepo: Repository<UserEntity>, regionAccessService: RegionAccessService);
    list(query: Record<string, string | string[] | undefined>, user?: CurrentUser): Promise<RegionItem[]>;
    tree(query: Record<string, string | string[] | undefined>, user?: CurrentUser): Promise<RegionTreeItem[]>;
    create(input: RegionInput): Promise<RegionItem>;
    update(id: string, input: RegionInput): Promise<RegionItem>;
    remove(id: string): Promise<void>;
    private findList;
    private normalizeLevel;
    private normalizeStatus;
    private resolveParentId;
    private assertNotDescendantParent;
    private assertChildrenMatchLevel;
    private resolveUser;
    private getQueryValue;
    private toItem;
}
export {};
