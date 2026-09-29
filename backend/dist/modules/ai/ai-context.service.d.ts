import { Repository } from 'typeorm';
import { RegionPolicyFileEntity } from '../../infrastructure/database/entities/region-policy-file.entity';
import type { AiSceneContext } from './ai.types';
export declare class AiContextService {
    private readonly policyFileRepo;
    constructor(policyFileRepo: Repository<RegionPolicyFileEntity>);
    buildContext(bizType: string, bizId: string): Promise<AiSceneContext>;
    private buildPolicyFileContext;
}
