import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';

import { OperationLog } from '../../../common/decorators/operation-log.decorator';
import { AccessTokenGuard } from '../../../common/guards/access-token.guard';
import { UserInput } from './dto';
import { SystemUserService } from './user.service';

@Controller('system/user')
@UseGuards(AccessTokenGuard)
export class SystemUserController {
  constructor(private readonly userService: SystemUserService) {}

  @Get('list')
  async list(
    @Query() query: Record<string, string | string[] | undefined>,
  ): Promise<unknown> {
    return this.userService.list(query);
  }

  @Post()
  @OperationLog({ module: '系统管理-用户', action: '新增用户' })
  async create(@Body() body: UserInput): Promise<unknown> {
    return this.userService.create(body);
  }

  @Put(':id')
  @OperationLog({ module: '系统管理-用户', action: '修改用户' })
  async update(@Param('id') id: string, @Body() body: UserInput): Promise<unknown> {
    return this.userService.update(id, body);
  }

  @Delete(':id')
  @OperationLog({ module: '系统管理-用户', action: '删除用户' })
  async remove(@Param('id') id: string) {
    await this.userService.remove(id);
    return null;
  }
}
