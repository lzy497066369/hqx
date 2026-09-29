import { Repository } from 'typeorm';
import { AiResultEntity } from '../../infrastructure/database/entities/ai-result.entity';
export declare class AiResultService {
    private readonly resultRepo;
    constructor(resultRepo: Repository<AiResultEntity>);
    createResult(input: {
        confidence?: null | string;
        scene: string;
        structuredResult: unknown;
        summary: null | string;
        taskId: string;
    }): Promise<AiResultEntity>;
    updateStatus(id: string, status: 'confirmed' | 'rejected', userId?: number | string): Promise<AiResultEntity>;
}
