import { Repository } from 'typeorm';
import type { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { RegionEntity } from '../../../infrastructure/database/entities/region.entity';
export declare class RegionAccessService {
    private readonly regionRepo;
    constructor(regionRepo: Repository<RegionEntity>);
    isSystemAdmin(user?: CurrentUser): boolean;
    getAccessibleRegionIds(user?: CurrentUser): Promise<Set<string> | null>;
    assertHasRegionAccess(user?: CurrentUser): Promise<void>;
    assertCanAccessRegion(user: CurrentUser | undefined, regionId: null | string | undefined, options?: {
        allowAllForAdmin?: boolean;
    }): Promise<void>;
    filterRegionIdsForUser(user: CurrentUser | undefined, regionIds: Array<null | string>): Promise<Set<null | string>>;
    getRegionOrThrow(id: string): Promise<RegionEntity>;
    private collectDescendantIds;
}
