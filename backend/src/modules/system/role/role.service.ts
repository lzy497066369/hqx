import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';

import { MenuEntity } from '../../../infrastructure/database/entities/menu.entity';
import { PermissionEntity } from '../../../infrastructure/database/entities/permission.entity';
import { RolePermissionEntity } from '../../../infrastructure/database/entities/role-permission.entity';
import { RoleEntity } from '../../../infrastructure/database/entities/role.entity';
import { UserRoleEntity } from '../../../infrastructure/database/entities/user-role.entity';
import { RoleInput } from './dto';
import {
  normalizeArray,
  toNumber,
  toNullableString,
  toStringId,
} from '../shared/system.utils';

type RoleItem = {
  createTime: string;
  id: string;
  name: string;
  permissions?: string[];
  remark: string | null;
  status: number;
  updateTime: string;
};

@Injectable()
export class SystemRoleService {
  constructor(
    @InjectRepository(RoleEntity)
    private readonly roleRepo: Repository<RoleEntity>,
    @InjectRepository(MenuEntity)
    private readonly menuRepo: Repository<MenuEntity>,
    @InjectRepository(PermissionEntity)
    private readonly permissionRepo: Repository<PermissionEntity>,
    @InjectRepository(RolePermissionEntity)
    private readonly rolePermissionRepo: Repository<RolePermissionEntity>,
    @InjectRepository(UserRoleEntity)
    private readonly userRoleRepo: Repository<UserRoleEntity>,
  ) {}

  async list(): Promise<{ items: RoleItem[]; total: number }> {
    const rows = await this.roleRepo.find({
      relations: {
        rolePermissions: {
          permission: true,
        },
      },
      order: {
        id: 'ASC',
      },
    });

    const items = await Promise.all(rows.map((row) => this.toItem(row)));
    return {
      items,
      total: items.length,
    };
  }

  async create(input: RoleInput): Promise<RoleItem> {
    if (!input.name?.trim()) {
      throw new BadRequestException('角色名称不能为空');
    }

    const entity = this.roleRepo.create({
      code: this.normalizeCode(input.name.trim()),
      name: input.name.trim(),
      remark: toNullableString(input.remark),
      status: toNumber(input.status, 1),
    });
    const saved = await this.roleRepo.save(entity);
    await this.syncPermissions(saved.id, normalizeArray(input.permissions));
    return this.toItem(await this.reloadRole(saved.id));
  }

  async update(id: string, input: RoleInput): Promise<RoleItem> {
    const entity = await this.roleRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new NotFoundException('角色不存在');
    }

    if (input.name !== undefined) {
      entity.name = input.name.trim();
    }
    if (input.remark !== undefined) {
      entity.remark = toNullableString(input.remark);
    }
    if (input.status !== undefined) {
      entity.status = toNumber(input.status, entity.status);
    }

    const saved = await this.roleRepo.save(entity);
    if (input.permissions !== undefined) {
      await this.syncPermissions(saved.id, normalizeArray(input.permissions));
    }
    return this.toItem(await this.reloadRole(saved.id));
  }

  async remove(id: string): Promise<void> {
    const entity = await this.roleRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new NotFoundException('角色不存在');
    }

    await this.rolePermissionRepo.delete({ roleId: entity.id });
    await this.userRoleRepo.delete({ roleId: entity.id });
    await this.roleRepo.delete({ id: entity.id });
  }

  private async reloadRole(id: string): Promise<RoleEntity> {
    const row = await this.roleRepo.findOne({
      relations: {
        rolePermissions: {
          permission: true,
        },
      },
      where: { id: toStringId(id) },
    });
    if (!row) {
      throw new NotFoundException('角色不存在');
    }
    return row;
  }

  private async syncPermissions(roleId: string, menuIds: string[]): Promise<void> {
    const selectedMenus = menuIds.length
      ? await this.menuRepo.find({
          where: {
            id: In(menuIds),
          },
        })
      : [];
    const codes = [...new Set(selectedMenus.map((item) => item.authCode).filter(Boolean) as string[])];

    await this.rolePermissionRepo.delete({ roleId: toStringId(roleId) });
    if (codes.length === 0) {
      return;
    }

    const existingPermissions = await this.permissionRepo.find({
      where: {
        code: In(codes),
      },
    });
    const permissionMap = new Map(existingPermissions.map((item) => [item.code, item]));
    const savedPermissions: PermissionEntity[] = [];

    for (const menu of selectedMenus) {
      if (!menu.authCode) {
        continue;
      }

      const existed = permissionMap.get(menu.authCode);
      if (existed) {
        savedPermissions.push(existed);
        continue;
      }

      const permission = await this.permissionRepo.save(
        this.permissionRepo.create({
          code: menu.authCode,
          name: menu.title,
          type: menu.menuType,
          status: menu.status,
        }),
      );
      permissionMap.set(permission.code, permission);
      savedPermissions.push(permission);
    }

    const uniquePermissions = new Map(savedPermissions.map((item) => [item.code, item]));
    await this.rolePermissionRepo.save(
      [...uniquePermissions.values()].map((permission) =>
        this.rolePermissionRepo.create({
          permissionId: permission.id,
          roleId: toStringId(roleId),
        }),
      ),
    );
  }

  private async toItem(row: RoleEntity): Promise<RoleItem> {
    const permissionCodes =
      row.rolePermissions
        ?.map((item) => item.permission?.code)
        .filter((item): item is string => Boolean(item)) ?? [];
    const menus = permissionCodes.length
      ? await this.menuRepo.find({
          where: {
            authCode: In(permissionCodes),
          },
        })
      : [];

    return {
      createTime: row.createdAt.toISOString(),
      id: String(row.id),
      name: row.name,
      permissions: menus.map((item) => String(item.id)),
      remark: row.remark ?? null,
      status: row.status,
      updateTime: row.updatedAt.toISOString(),
    };
  }

  private normalizeCode(name: string, fallback?: string): string {
    const code = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');

    return code || fallback || `role_${Date.now()}`;
  }
}
