import { Column, Entity, OneToMany } from 'typeorm';

import { BaseEntityModel } from './base.entity';
import { RolePermissionEntity } from './role-permission.entity';
import { UserRoleEntity } from './user-role.entity';

@Entity('sys_role')
export class RoleEntity extends BaseEntityModel {
  @Column({ type: 'varchar', length: 64, unique: true })
  code!: string;

  @Column({ type: 'varchar', length: 64 })
  name!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  remark!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  status!: number;

  @OneToMany(() => UserRoleEntity, (item) => item.role)
  userRoles?: UserRoleEntity[];

  @OneToMany(() => RolePermissionEntity, (item) => item.role)
  rolePermissions?: RolePermissionEntity[];
}
