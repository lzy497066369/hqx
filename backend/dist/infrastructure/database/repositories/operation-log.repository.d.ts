import { Repository } from 'typeorm';
import { OperationLogEntity } from '../entities/operation-log.entity';
export declare class OperationLogRepository {
    private readonly operationLogRepo;
    constructor(operationLogRepo: Repository<OperationLogEntity>);
    createAndSave(data: Partial<OperationLogEntity>): Promise<OperationLogEntity>;
    findAll(): Promise<OperationLogEntity[]>;
}
