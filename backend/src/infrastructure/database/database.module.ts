import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MenuEntity } from './entities/menu.entity';
import { OperationLogEntity } from './entities/operation-log.entity';
import { DeptEntity } from './entities/dept.entity';
import { PermissionEntity } from './entities/permission.entity';
import { RolePermissionEntity } from './entities/role-permission.entity';
import { RoleEntity } from './entities/role.entity';
import { UserRoleEntity } from './entities/user-role.entity';
import { UserEntity } from './entities/user.entity';
import { MenuRepository } from './repositories/menu.repository';
import { OperationLogRepository } from './repositories/operation-log.repository';
import { DeptRepository } from './repositories/dept.repository';
import { PermissionRepository } from './repositories/permission.repository';
import { RoleRepository } from './repositories/role.repository';
import { UserRepository } from './repositories/user.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      RoleEntity,
      UserRoleEntity,
      PermissionEntity,
      RolePermissionEntity,
      DeptEntity,
      MenuEntity,
      OperationLogEntity,
    ]),
  ],
  providers: [
    UserRepository,
    RoleRepository,
    PermissionRepository,
    DeptRepository,
    MenuRepository,
    OperationLogRepository,
  ],
  exports: [
    TypeOrmModule,
    UserRepository,
    RoleRepository,
    PermissionRepository,
    DeptRepository,
    MenuRepository,
    OperationLogRepository,
  ],
})
export class DatabaseModule {}
