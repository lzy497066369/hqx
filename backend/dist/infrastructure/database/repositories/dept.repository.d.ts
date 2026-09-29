import { Repository } from 'typeorm';
import { DeptEntity } from '../entities/dept.entity';
export declare class DeptRepository {
    private readonly deptRepo;
    constructor(deptRepo: Repository<DeptEntity>);
    findAll(): Promise<DeptEntity[]>;
}
