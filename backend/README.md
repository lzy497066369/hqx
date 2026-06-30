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
