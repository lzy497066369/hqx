import { Column, Entity, Index, OneToMany } from 'typeorm';

import type { PortalType } from '../../../common/types/portal-type';
import { BaseEntityModel } from './base.entity';
import { RolePermissionEntity } from './role-permission.entity';

@Entity('sys_permission')
@Index('uk_sys_permission_portal_code', ['portalType', 'code'], {
  unique: true,
})
export class PermissionEntity extends BaseEntityModel {
  @Column({ name: 'portal_type', type: 'varchar', length: 16, default: 'admin' })
  portalType!: PortalType;

  @Column({ length: 128 })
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
