export interface CurrentUser {
  email?: string | null;
  homePath?: string;
  id: number;
  permissions?: string[];
  phone?: string | null;
  realName: string;
  roles: string[];
  username: string;
  roleNames?: string[];
}
