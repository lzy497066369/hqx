import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';

import { CurrentUserInfo } from '../../../common/decorators/current-user.decorator';
import { OperationLog } from '../../../common/decorators/operation-log.decorator';
import { RequirePermissions } from '../../../common/decorators/require-access.decorator';
import { AccessTokenGuard } from '../../../common/guards/access-token.guard';
import { PermissionGuard } from '../../../common/guards/permission.guard';
import { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { EnterpriseInput } from './dto';
import { EnterpriseProfileService } from './profile.service';

@Controller('enterprise/profile')
@UseGuards(AccessTokenGuard, PermissionGuard)
export class EnterpriseProfileController {
  constructor(
    private readonly enterpriseProfileService: EnterpriseProfileService,
  ) {}

  @Get('list')
  @RequirePermissions('Enterprise:Profile:List')
  async list(
    @CurrentUserInfo() user: CurrentUser,
    @Query() query: Record<string, string | string[] | undefined>,
  ): Promise<unknown> {
    return this.enterpriseProfileService.list(query, user);
  }

  @Get(':id')
  @RequirePermissions('Enterprise:Profile:List')
  async detail(
    @CurrentUserInfo() user: CurrentUser,
    @Param('id') id: string,
  ): Promise<unknown> {
    return this.enterpriseProfileService.detail(id, user);
  }

  @Post()
  @RequirePermissions('Enterprise:Profile:Create')
  @OperationLog({ module: '企业管理-企业资料', action: '新增企业资料' })
  async create(
    @Body() body: EnterpriseInput,
    @CurrentUserInfo() user: CurrentUser,
  ): Promise<unknown> {
    return this.enterpriseProfileService.create(body, user);
  }

  @Put(':id')
  @RequirePermissions('Enterprise:Profile:Edit')
  @OperationLog({ module: '企业管理-企业资料', action: '修改企业资料' })
  async update(
    @CurrentUserInfo() user: CurrentUser,
    @Param('id') id: string,
    @Body() body: EnterpriseInput,
  ): Promise<unknown> {
    return this.enterpriseProfileService.update(id, body, user);
  }

  @Delete(':id')
  @RequirePermissions('Enterprise:Profile:Delete')
  @OperationLog({ module: '企业管理-企业资料', action: '删除企业资料' })
  async remove(
    @CurrentUserInfo() user: CurrentUser,
    @Param('id') id: string,
  ) {
    await this.enterpriseProfileService.remove(id, user);
    return null;
  }
}
