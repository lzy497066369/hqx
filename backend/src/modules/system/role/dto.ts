export interface RoleInput {
  name?: string;
  permissions?: string[] | string;
  remark?: string | null;
  status?: number | string;
}
