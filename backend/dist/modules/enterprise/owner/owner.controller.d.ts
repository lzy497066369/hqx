import { EnterpriseOwnerInput } from './dto';
import { EnterpriseOwnerService } from './owner.service';
export declare class EnterpriseOwnerController {
    private readonly ownerService;
    constructor(ownerService: EnterpriseOwnerService);
    list(query: Record<string, string | string[] | undefined>): Promise<unknown>;
    detail(id: string): Promise<unknown>;
    create(body: EnterpriseOwnerInput): Promise<unknown>;
    update(id: string, body: EnterpriseOwnerInput): Promise<unknown>;
    resetPassword(id: string): Promise<null>;
    remove(id: string): Promise<null>;
}
