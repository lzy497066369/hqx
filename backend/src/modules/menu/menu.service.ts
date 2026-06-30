import { Injectable } from '@nestjs/common';

import { MenuEntity } from '../../infrastructure/database/entities/menu.entity';
import { MenuRepository } from '../../infrastructure/database/repositories/menu.repository';
import { AuthService } from '../auth/auth.service';
import { MenuNode } from './menu-node.interface';

type MenuTreeNode = MenuNode & {
  parentId: string | null;
};

@Injectable()
export class MenuService {
  constructor(
    private readonly authService: AuthService,
    private readonly menuRepository: MenuRepository,
  ) {}

  async getMenus(accessToken: string): Promise<MenuNode[]> {
    const user = this.authService.getCurrentUser(accessToken);
    const rows = await this.menuRepository.findAll();
    const tree = this.buildTree(rows);
    return this.filterTreeByRole(tree, user.roles);
  }

  private buildTree(rows: MenuEntity[]): MenuNode[] {
    const nodeMap = new Map<string, MenuTreeNode>();

    rows.forEach((row) => {
      nodeMap.set(String(row.id), {
        authCode: row.authCode ?? undefined,
        children: [],
        component: row.component ?? undefined,
        id: String(row.id),
        meta: {
          icon: row.icon ?? undefined,
          title: row.title,
        },
        name: row.name,
        orderNum: row.orderNum,
        parentId: row.parentId,
        path: row.path,
        redirect: row.redirectPath ?? undefined,
        status: row.status,
        type: (row.menuType as MenuNode['type']) ?? 'menu',
      });
    });

    const roots: MenuTreeNode[] = [];

    nodeMap.forEach((node) => {
      if (!node.parentId) {
        roots.push(node);
        return;
      }

      const parent = nodeMap.get(String(node.parentId));
      if (!parent) {
        roots.push(node);
        return;
      }

      parent.children = parent.children ?? [];
      parent.children.push(node);
    });

    const sortAndNormalize = (list: MenuTreeNode[]): MenuNode[] =>
      list
        .slice()
        .sort(
          (left, right) =>
            left.orderNum - right.orderNum || left.id.localeCompare(right.id),
        )
        .map(({ parentId, children, ...node }) => ({
          ...node,
          ...(children && children.length > 0
            ? { children: sortAndNormalize(children as MenuTreeNode[]) }
            : {}),
        }));

    return sortAndNormalize(roots);
  }

  private filterTreeByRole(list: MenuNode[], roles: string[]): MenuNode[] {
    const allowedCodes = new Set(
      this.authService.getAccessCodes({
        id: 0,
        realName: '',
        roles,
        username: '',
      }),
    );

    const walk = (node: MenuNode): MenuNode | null => {
      const children = node.children
        ?.map(walk)
        .filter((item): item is MenuNode => Boolean(item));

      const isAllowed =
        !node.authCode ||
        allowedCodes.has(node.authCode) ||
        node.type === 'catalog';

      if (!isAllowed && (!children || children.length === 0)) {
        return null;
      }

      return {
        ...node,
        ...(children && children.length > 0 ? { children } : {}),
      };
    };

    return list
      .map(walk)
      .filter((item): item is MenuNode => Boolean(item));
  }
}
