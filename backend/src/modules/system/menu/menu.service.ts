import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MenuEntity } from '../../../infrastructure/database/entities/menu.entity';
import { MenuInput } from './dto';
import {
  buildTree,
  toNullableString,
  toNumber,
  toStringId,
} from '../shared/system.utils';

type MenuItem = {
  authCode?: string | null;
  children?: MenuItem[];
  component?: string | null;
  createTime: string;
  id: string;
  meta: {
    icon?: string | null;
    title: string;
  };
  name: string;
  orderNum: number;
  parentId: string | null;
  path: string;
  redirect?: string | null;
  status: number;
  type: 'catalog' | 'menu' | 'button';
  updateTime: string;
};

@Injectable()
export class SystemMenuService {
  constructor(
    @InjectRepository(MenuEntity)
    private readonly menuRepo: Repository<MenuEntity>,
  ) {}

  async list(): Promise<MenuItem[]> {
    const rows = await this.menuRepo.find({
      order: {
        orderNum: 'ASC',
        id: 'ASC',
      },
    });

    return buildTree(
      rows.map((row) => this.toItem(row)),
      (left, right) => left.orderNum - right.orderNum || left.id.localeCompare(right.id),
    );
  }

  async isNameExists(name: string, id?: string): Promise<boolean> {
    if (!name.trim()) {
      return false;
    }

    const qb = this.menuRepo
      .createQueryBuilder('menu')
      .where('menu.name = :name', { name: name.trim() });

    if (id) {
      qb.andWhere('menu.id <> :id', { id: toStringId(id) });
    }

    return (await qb.getCount()) > 0;
  }

  async isPathExists(path: string, id?: string): Promise<boolean> {
    if (!path.trim()) {
      return false;
    }

    const qb = this.menuRepo
      .createQueryBuilder('menu')
      .where('menu.path = :path', { path: path.trim() });

    if (id) {
      qb.andWhere('menu.id <> :id', { id: toStringId(id) });
    }

    return (await qb.getCount()) > 0;
  }

  async create(input: MenuInput): Promise<MenuItem> {
    this.assertRequired(input);
    const entity = this.menuRepo.create(this.normalizeInput(input));
    return this.toItem(await this.menuRepo.save(entity));
  }

  async update(id: string, input: MenuInput): Promise<MenuItem> {
    const entity = await this.menuRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new NotFoundException('菜单不存在');
    }

    Object.assign(entity, this.normalizeInput(input, entity));
    return this.toItem(await this.menuRepo.save(entity));
  }

  async remove(id: string): Promise<void> {
    const entity = await this.menuRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new NotFoundException('菜单不存在');
    }

    await this.menuRepo.delete({ id: entity.id });
  }

  private normalizeInput(input: MenuInput, current?: MenuEntity): Partial<MenuEntity> {
    const title = input.meta?.title?.trim() ?? current?.title;
    const path = input.path?.trim() ?? current?.path;
    const name = input.name?.trim() ?? current?.name;

    if (!title || !path || !name) {
      this.assertRequired(input, current);
    }

    return {
      authCode:
        input.authCode === undefined
          ? current?.authCode ?? null
          : toNullableString(input.authCode),
      component:
        input.component === undefined
          ? current?.component ?? null
          : toNullableString(input.component),
      icon:
        input.meta?.icon === undefined
          ? current?.icon ?? null
          : toNullableString(input.meta.icon),
      menuType:
        input.type === undefined
          ? current?.menuType ?? 'menu'
          : String(input.type),
      name,
      orderNum:
        input.orderNum === undefined
          ? current?.orderNum ?? 0
          : toNumber(input.orderNum, current?.orderNum ?? 0),
      parentId:
        input.parentId === undefined
          ? current?.parentId ?? null
          : toNullableString(input.parentId),
      path,
      redirectPath:
        input.redirect === undefined
          ? current?.redirectPath ?? null
          : toNullableString(input.redirect),
      status:
        input.status === undefined
          ? current?.status ?? 1
          : toNumber(input.status, current?.status ?? 1),
      title,
    };
  }

  private assertRequired(input: MenuInput, current?: MenuEntity): void {
    const name = input.name?.trim() ?? current?.name;
    const path = input.path?.trim() ?? current?.path;
    const title = input.meta?.title?.trim() ?? current?.title;
    if (!name || !path || !title) {
      throw new BadRequestException('菜单名称、路径和标题不能为空');
    }
  }

  private toItem(row: MenuEntity): MenuItem {
    return {
      authCode: row.authCode,
      component: row.component,
      createTime: row.createdAt.toISOString(),
      id: String(row.id),
      meta: {
        icon: row.icon,
        title: row.title,
      },
      name: row.name,
      orderNum: row.orderNum,
      parentId: row.parentId ? String(row.parentId) : null,
      path: row.path,
      redirect: row.redirectPath,
      status: row.status,
      type: (row.menuType as MenuItem['type']) ?? 'menu',
      updateTime: row.updatedAt.toISOString(),
    };
  }
}
