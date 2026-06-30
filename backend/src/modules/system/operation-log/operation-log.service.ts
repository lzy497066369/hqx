import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { OperationLogEntity } from '../../../infrastructure/database/entities/operation-log.entity';
import { OperationLogRepository } from '../../../infrastructure/database/repositories/operation-log.repository';

type OperationLogItem = {
  action: string;
  bizId: string | null;
  cost: number;
  createTime: string;
  errorMessage: string | null;
  id: string;
  ip: string | null;
  method: string | null;
  module: string;
  paramsText: string | null;
  realName: string | null;
  requestPath: string | null;
  resultText: string | null;
  success: number;
  updateTime: string;
  userId: string | null;
  userName: string | null;
};

@Injectable()
export class SystemOperationLogService {
  constructor(
    @InjectRepository(OperationLogEntity)
    private readonly operationLogRepo: Repository<OperationLogEntity>,
    private readonly operationLogRepository: OperationLogRepository,
  ) {}

  async list(): Promise<{ items: OperationLogItem[]; total: number }> {
    const rows = await this.operationLogRepository.findAll();
    const items = rows.map((row) => this.toItem(row));

    return {
      items,
      total: items.length,
    };
  }

  async create(
    input: Partial<OperationLogEntity>,
  ): Promise<OperationLogItem> {
    const entity = this.operationLogRepo.create(input);
    return this.toItem(await this.operationLogRepo.save(entity));
  }

  private toItem(row: OperationLogEntity): OperationLogItem {
    return {
      action: row.action,
      bizId: row.bizId,
      cost: row.cost,
      createTime: row.createdAt.toISOString(),
      errorMessage: row.errorMessage,
      id: String(row.id),
      ip: row.ip,
      method: row.method,
      module: row.module,
      paramsText: row.paramsText,
      realName: row.realName,
      requestPath: row.requestPath,
      resultText: row.resultText,
      success: row.success,
      updateTime: row.updatedAt.toISOString(),
      userId: row.userId,
      userName: row.userName,
    };
  }
}
