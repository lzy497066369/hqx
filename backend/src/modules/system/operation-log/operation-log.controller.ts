import { Controller, Get, UseGuards } from '@nestjs/common';

import { AccessTokenGuard } from '../../../common/guards/access-token.guard';
import { SystemOperationLogService } from './operation-log.service';

@Controller('system/operation-log')
@UseGuards(AccessTokenGuard)
export class SystemOperationLogController {
  constructor(
    private readonly operationLogService: SystemOperationLogService,
  ) {}

  @Get('list')
  async list(): Promise<unknown> {
    return this.operationLogService.list();
  }
}
