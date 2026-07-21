import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import type { CurrentUser } from '../../../common/interfaces/current-user.interface';
import { RegionEntity } from '../../../infrastructure/database/entities/region.entity';
import { toStringId } from '../../system/shared/system.utils';

@Injectable()
export class RegionAccessService {
  constructor(
    @InjectRepository(RegionEntity)
    private readonly regionRepo: Repository<RegionEntity>,
  ) {}

  isSystemAdmin(user?: CurrentUser): boolean {
    return Boolean(user?.roles?.includes('admin'));
  }

  async getAccessibleRegionIds(user?: CurrentUser): Promise<Set<string> | null> {
    if (this.isSystemAdmin(user)) {
      return null;
    }
    if (!user?.id) {
      return new Set();
    }

    const rows = await this.regionRepo.find({
      order: { id: 'ASC' },
      where: { status: 1 },
    });
    const ownedIds = rows
      .filter((row) => String(row.leaderUserId ?? '') === String(user.id))
      .map((row) => String(row.id));

    return this.collectDescendantIds(rows, ownedIds);
  }

  async assertHasRegionAccess(user?: CurrentUser): Promise<void> {
    const accessibleIds = await this.getAccessibleRegionIds(user);
    if (accessibleIds !== null && accessibleIds.size === 0) {
      throw new ForbiddenException('当前用户不是区域负责人，不能管理区域政策数据');
    }
  }

  async assertCanAccessRegion(
    user: CurrentUser | undefined,
    regionId: null | string | undefined,
    options: { allowAllForAdmin?: boolean } = {},
  ): Promise<void> {
    if (this.isSystemAdmin(user)) {
      if (!regionId && !options.allowAllForAdmin) {
        throw new ForbiddenException('请选择具体区域');
      }
      return;
    }

    if (!regionId) {
      throw new ForbiddenException('区域负责人不能操作全部区域');
    }
    const accessibleIds = await this.getAccessibleRegionIds(user);
    if (!accessibleIds?.has(String(regionId))) {
      throw new ForbiddenException('只能管理自己负责区域及下级区域的数据');
    }
  }

  async filterRegionIdsForUser(
    user: CurrentUser | undefined,
    regionIds: Array<null | string>,
  ): Promise<Set<null | string>> {
    const accessibleIds = await this.getAccessibleRegionIds(user);
    if (accessibleIds === null) {
      return new Set(regionIds);
    }
    return new Set(
      regionIds.filter((regionId) => regionId && accessibleIds.has(String(regionId))),
    );
  }

  async getRegionOrThrow(id: string): Promise<RegionEntity> {
    const entity = await this.regionRepo.findOne({ where: { id: toStringId(id) } });
    if (!entity) {
      throw new ForbiddenException('区域不存在或无权访问');
    }
    return entity;
  }

  private collectDescendantIds(
    rows: RegionEntity[],
    rootIds: string[],
  ): Set<string> {
    const childrenMap = new Map<string, string[]>();
    rows.forEach((row) => {
      const parentId = row.parentId ? String(row.parentId) : '';
      if (!childrenMap.has(parentId)) {
        childrenMap.set(parentId, []);
      }
      childrenMap.get(parentId)?.push(String(row.id));
    });

    const ids = new Set<string>();
    const queue = [...rootIds];
    while (queue.length > 0) {
      const id = queue.shift();
      if (!id || ids.has(id)) {
        continue;
      }
      ids.add(id);
      for (const childId of childrenMap.get(id) ?? []) {
        queue.push(childId);
      }
    }
    return ids;
  }
}
