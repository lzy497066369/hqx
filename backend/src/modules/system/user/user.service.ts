import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DeptEntity } from '../../../infrastructure/database/entities/dept.entity';
import { UserEntity } from '../../../infrastructure/database/entities/user.entity';
import { UserInput } from './dto';
import {
  toNullableString,
  toNumber,
  toStringId,
} from '../shared/system.utils';

type UserItem = {
  createTime: string;
  deptId: string | null;
  deptName: string | null;
  homePath?: string | null;
  id: string;
  name: string;
  remark: string | null;
  status: number;
  updateTime: string;
  username?: string;
};

@Injectable()
export class SystemUserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(DeptEntity)
    private readonly deptRepo: Repository<DeptEntity>,
  ) {}

  async list(query: Record<string, string | string[] | undefined>): Promise<{ items: UserItem[]; total: number }> {
    const rows = await this.userRepo.find({
      order: {
        id: 'ASC',
      },
    });

    let items = rows.map((row) => this.toItem(row));
    const name = this.getQueryValue(query.name)?.toLowerCase();
    const id = this.getQueryValue(query.id);
    const deptId = this.getQueryValue(query.deptId);
    const status = this.getQueryValue(query.status);
    const remark = this.getQueryValue(query.remark)?.toLowerCase();

    if (name) {
      items = items.filter((item) => item.name.toLowerCase().includes(name));
    }
    if (id) {
      items = items.filter((item) => item.id === id);
    }
    if (deptId) {
      items = items.filter((item) => item.deptId === deptId);
    }
    if (status !== undefined) {
      items = items.filter((item) => String(item.status) === status);
    }
    if (remark) {
      items = items.filter((item) => (item.remark ?? '').toLowerCase().includes(remark));
    }

    const page = Math.max(Number(this.getQueryValue(query.page) ?? 1), 1);
    const pageSizeValue = this.getQueryValue(query.pageSize);
    const pageSize = Math.max(Number((pageSizeValue ?? items.length) || 10), 1);
    const start = (page - 1) * pageSize;

    return {
      items: items.slice(start, start + pageSize),
      total: items.length,
    };
  }

  async create(input: UserInput): Promise<UserItem> {
    if (!input.name?.trim()) {
      throw new BadRequestException('用户名称不能为空');
    }

    const dept = await this.resolveDept(input.deptId);
    const username = input.username?.trim() || input.name.trim();
    const entity = this.userRepo.create({
      deptId: dept?.id ?? null,
      deptName: dept?.name ?? null,
      homePath: toNullableString(input.homePath) ?? '/dashboard/workspace',
      password: input.password?.trim() || '123456',
      realName: input.name.trim(),
      remark: toNullableString(input.remark),
      status: toNumber(input.status, 1),
      username,
    });
    return this.toItem(await this.userRepo.save(entity));
  }

  async update(id: string, input: UserInput): Promise<UserItem> {
    const entity = await this.userRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new NotFoundException('用户不存在');
    }

    if (input.name !== undefined) {
      entity.realName = input.name.trim();
      if (!input.username?.trim()) {
        entity.username = entity.username || input.name.trim();
      }
    }
    if (input.username !== undefined) {
      entity.username = input.username.trim();
    }
    if (input.password !== undefined && input.password.trim()) {
      entity.password = input.password.trim();
    }
    if (input.homePath !== undefined) {
      entity.homePath = toNullableString(input.homePath);
    }
    if (input.remark !== undefined) {
      entity.remark = toNullableString(input.remark);
    }
    if (input.status !== undefined) {
      entity.status = toNumber(input.status, entity.status);
    }
    if (input.deptId !== undefined) {
      const dept = await this.resolveDept(input.deptId);
      entity.deptId = dept?.id ?? null;
      entity.deptName = dept?.name ?? null;
    }

    return this.toItem(await this.userRepo.save(entity));
  }

  async remove(id: string): Promise<void> {
    const entity = await this.userRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new NotFoundException('用户不存在');
    }

    await this.userRepo.delete({ id: entity.id });
  }

  private async resolveDept(deptId?: string | null): Promise<DeptEntity | null> {
    if (!deptId) {
      return null;
    }

    return this.deptRepo.findOne({ where: { id: toStringId(deptId) } });
  }

  private getQueryValue(value: string | string[] | undefined): string | undefined {
    if (Array.isArray(value)) {
      return value[0];
    }
    return value;
  }

  private toItem(row: UserEntity): UserItem {
    return {
      createTime: row.createdAt.toISOString(),
      deptId: row.deptId,
      deptName: row.deptName,
      homePath: row.homePath,
      id: String(row.id),
      name: row.realName,
      remark: row.remark,
      status: row.status,
      updateTime: row.updatedAt.toISOString(),
      username: row.username,
    };
  }
}
