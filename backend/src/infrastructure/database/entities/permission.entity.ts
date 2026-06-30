import { Column, Entity, OneToMany } from 'typeorm';

import { BaseEntityModel } from './base.entity';
import { RolePermissionEntity } from './role-permission.entity';

@Entity('sys_permission')
export class PermissionEntity extends BaseEntityModel {
  @Column({ length: 128, unique: true })
  code!: string;

  @Column({ length: 128 })
  name!: string;

  @Column({ length: 32 })
  type!: string;

  @Column({ type: 'tinyint', default: 1 })
  status!: number;

  @OneToMany(() => RolePermissionEntity, (item) => item.permission)
  rolePermissions?: RolePermissionEntity[];
}
