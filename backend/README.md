# Backend

NestJS backend for `new_kjqb`.

## Stack

- NestJS
- TypeORM
- MySQL 5.6 compatible schema
- Redis ready for later auth/session caching

## Scope

- `POST /auth/login`
- `GET /user/info`
- `GET /menu/all`
- `GET /auth/codes`
- `POST /auth/refresh`
- `POST /auth/logout`

## Compatibility notes

- Database schema avoids MySQL 8-only features.
- No JSON column, CTE, window function, generated column, or invisible index usage.
- Use `varchar`, `datetime`, `tinyint`, and join tables for portability.
- Import `sql/schema.mysql56.sql` on the online MySQL 5.6.50-log server.

## Database delivery

- 新环境：执行 `sql/schema.mysql56.sql`，再按需要单独执行 `sql/region-init-2025.sql`；不要执行历史演示数据脚本。
- 已有环境：先运行 `npm run db:migrate` 查看受控升级顺序，再运行 `npm run db:migrate:status` 只读检查已执行记录。
- 明确仍停留在 `2026-07-04` 基线的库：确认备份后运行 `npm run db:migrate -- --apply --allow-untracked-history`。
- 已上线且历史执行状态不确定的库：完成结构核对后运行 `npm run db:migrate -- --adopt-current --confirm-adopt-current`，仅登记当前结构，不执行历史 SQL；后续新增迁移将正常登记。
- 脚本会在 `sys_schema_migration` 保存成功执行文件的 SHA-256；失败的迁移不会登记，修复后可重试。
- 测试、预发布和生产环境必须设置 `DB_SYNCHRONIZE=false`。结构变更只能通过新的、可登记的 SQL 迁移交付。

## Verification

- `npm run test` 会构建后端并执行离线安全边界检查，不连接数据库。
- `npm run verify:security-boundaries` 会基于已有构建产物执行同一组检查。

## Upload Access

- 企业附件不再通过 `/uploads/enterprise/` 或通用 `/upload/stream/*` 访问，必须使用对应企业记录的受控预览接口。
- 通用流式上传单文件上限为 20 MiB；超限或传输失败时会删除未完成文件。

## CORS

- 开发环境默认仅允许 `http://localhost:5998`、`http://localhost:5999` 及其 `127.0.0.1` 等价地址。
- 生产环境必须通过 `CORS_ORIGINS` 配置前端源（逗号分隔）；未配置时不允许跨域请求。

## Authentication Safety

- 登录失败会按账号和来源地址执行内存节流：15 分钟内累计 5 次失败后锁定 15 分钟。
- 当前节流与会话均为单进程内存实现；多实例生产部署前需要替换为 Redis 等共享存储。
