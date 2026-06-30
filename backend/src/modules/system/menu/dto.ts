export interface MenuInput {
  authCode?: string | null;
  component?: string | null;
  meta?: {
    icon?: string | null;
    title?: string;
  };
  name?: string;
  orderNum?: number | string;
  parentId?: string | null;
  path?: string;
  redirect?: string | null;
  status?: number | string;
  type?: 'catalog' | 'menu' | 'button' | string;
}
