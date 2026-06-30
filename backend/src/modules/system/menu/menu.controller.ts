import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';

import { OperationLog } from '../../../common/decorators/operation-log.decorator';
import { AccessTokenGuard } from '../../../common/guards/access-token.guard';
import { MenuInput } from './dto';
import { SystemMenuService } from './menu.service';

@Controller('system/menu')
@UseGuards(AccessTokenGuard)
export class SystemMenuController {
  constructor(private readonly menuService: SystemMenuService) {}

  @Get('list')
  async list(): Promise<unknown> {
    return this.menuService.list();
  }

  @Get('name-exists')
  async nameExists(@Query('name') name: string, @Query('id') id?: string) {
    return this.menuService.isNameExists(name ?? '', id);
  }

  @Get('path-exists')
  async pathExists(@Query('path') path: string, @Query('id') id?: string) {
    return this.menuService.isPathExists(path ?? '', id);
  }

  @Post()
  @OperationLog({ module: '系统管理-菜单', action: '新增菜单' })
  async create(@Body() body: MenuInput): Promise<unknown> {
    return this.menuService.create(body);
  }

  @Put(':id')
  @OperationLog({ module: '系统管理-菜单', action: '修改菜单' })
  async update(@Param('id') id: string, @Body() body: MenuInput): Promise<unknown> {
    return this.menuService.update(id, body);
  }

  @Delete(':id')
  @OperationLog({ module: '系统管理-菜单', action: '删除菜单' })
  async remove(@Param('id') id: string) {
    await this.menuService.remove(id);
    return null;
  }
}
