import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DeptEntity } from '../../../infrastructure/database/entities/dept.entity';
import { DeptInput } from './dto';
import { buildTree, toNullableString, toNumber, toStringId } from '../shared/system.utils';

type DeptItem = {
  children?: DeptItem[];
  createTime: string;
  id: string;
  name: string;
  parentId: string | null;
  remark: string | null;
  sortNum: number;
  status: number;
  updateTime: string;
};

@Injectable()
export class SystemDeptService {
  constructor(
    @InjectRepository(DeptEntity)
    private readonly deptRepo: Repository<DeptEntity>,
  ) {}

  async list(): Promise<DeptItem[]> {
    const rows = await this.deptRepo.find({
      order: {
        sortNum: 'ASC',
        id: 'ASC',
      },
    });

    return buildTree(
      rows.map((row) => this.toItem(row)),
      (left, right) => left.sortNum - right.sortNum || left.id.localeCompare(right.id),
    );
  }

  async create(input: DeptInput): Promise<DeptItem> {
    if (!input.name?.trim()) {
      throw new BadRequestException('部门名称不能为空');
    }

    const entity = this.deptRepo.create({
      name: input.name.trim(),
      parentId: toNullableString(input.parentId),
      remark: toNullableString(input.remark),
      sortNum: toNumber(input.sortNum, 0),
      status: toNumber(input.status, 1),
    });
    return this.toItem(await this.deptRepo.save(entity));
  }

  async update(id: string, input: DeptInput): Promise<DeptItem> {
    const entity = await this.deptRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new NotFoundException('部门不存在');
    }

    if (input.name !== undefined) {
      entity.name = input.name.trim();
    }
    if (input.parentId !== undefined) {
      entity.parentId = toNullableString(input.parentId);
    }
    if (input.remark !== undefined) {
      entity.remark = toNullableString(input.remark);
    }
    if (input.sortNum !== undefined) {
      entity.sortNum = toNumber(input.sortNum, entity.sortNum);
    }
    if (input.status !== undefined) {
      entity.status = toNumber(input.status, entity.status);
    }

    return this.toItem(await this.deptRepo.save(entity));
  }

  async remove(id: string): Promise<void> {
    const entity = await this.deptRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new NotFoundException('部门不存在');
    }

    await this.deptRepo.delete({ id: entity.id });
  }

  private toItem(row: DeptEntity): DeptItem {
    return {
      createTime: row.createdAt.toISOString(),
      id: String(row.id),
      name: row.name,
      parentId: row.parentId ? String(row.parentId) : null,
      remark: row.remark,
      sortNum: row.sortNum,
      status: row.status,
      updateTime: row.updatedAt.toISOString(),
    };
  }
}
