import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';

import { OperationLog } from '../../../common/decorators/operation-log.decorator';
import { AccessTokenGuard } from '../../../common/guards/access-token.guard';
import { RoleInput } from './dto';
import { SystemRoleService } from './role.service';

@Controller('system/role')
@UseGuards(AccessTokenGuard)
export class SystemRoleController {
  constructor(private readonly roleService: SystemRoleService) {}

  @Get('list')
  async list(): Promise<unknown> {
    return this.roleService.list();
  }

  @Post()
  @OperationLog({ module: '系统管理-角色', action: '新增角色' })
  async create(@Body() body: RoleInput): Promise<unknown> {
    return this.roleService.create(body);
  }

  @Put(':id')
  @OperationLog({ module: '系统管理-角色', action: '修改角色' })
  async update(@Param('id') id: string, @Body() body: RoleInput): Promise<unknown> {
    return this.roleService.update(id, body);
  }

  @Delete(':id')
  @OperationLog({ module: '系统管理-角色', action: '删除角色' })
  async remove(@Param('id') id: string) {
    await this.roleService.remove(id);
    return null;
  }
}
