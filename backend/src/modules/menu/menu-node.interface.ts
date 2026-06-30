export interface MenuNode {
  authCode?: string;
  children?: MenuNode[];
  component?: string;
  id: string;
  orderNum: number;
  parentId?: string | null;
  meta: {
    icon?: string;
    title: string;
  };
  name: string;
  path: string;
  redirect?: string;
  status: number;
  type: 'catalog' | 'menu' | 'button';
}
