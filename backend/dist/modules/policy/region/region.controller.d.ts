import type { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { RegionInput } from './dto';
import { PolicyRegionService } from './region.service';
export declare class PolicyRegionController {
    private readonly regionService;
    constructor(regionService: PolicyRegionService);
    list(query: Record<string, string | string[] | undefined>, currentUser: CurrentUser): Promise<unknown>;
    tree(query: Record<string, string | string[] | undefined>, currentUser: CurrentUser): Promise<unknown>;
    create(body: RegionInput): Promise<unknown>;
    update(id: string, body: RegionInput): Promise<unknown>;
    remove(id: string): Promise<null>;
}
