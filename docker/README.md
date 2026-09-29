# Docker 部署

这套编排只包含主业务系统：`backend`、`web-admin` 和 `web-client`。`iam` 目录暂不纳入本次 Docker 化。

## 启动

```powershell
Copy-Item docker/.env.example docker/.env
docker compose --env-file docker/.env -f docker/compose.yml up -d --build
```

启动后访问：

- 管理端：http://localhost:5999
- 客户端：http://localhost:5998
- 后端健康检查：http://localhost:3000/health

前端容器通过 Nginx 将 `/api` 和 `/uploads` 转发到 backend，因此浏览器请求使用同源地址，不需要额外配置跨域地址。

## 常用命令

```powershell
docker compose --env-file docker/.env -f docker/compose.yml ps
docker compose --env-file docker/.env -f docker/compose.yml logs -f backend
docker compose --env-file docker/.env -f docker/compose.yml down
```

MySQL 的初始化脚本来自 `backend/sql/schema.mysql56.sql`，只会在新的 `mysql-data` volume 首次启动时执行。需要重新初始化本地数据库时：

```powershell
docker compose --env-file docker/.env -f docker/compose.yml down -v
```

该命令会删除 Docker 管理的 MySQL、Redis 和上传文件 volume，请确认不需要保留数据后再执行。已有数据库不要删除 volume，应继续使用 backend 现有的迁移脚本。

## 使用现有 backend 环境变量

也可以直接使用现有后端环境文件中的 API 密钥和业务配置：

```powershell
docker compose --env-file backend/.env -f docker/compose.yml up -d --build
```

Compose 会在容器环境中覆盖 `DB_HOST`、`REDIS_HOST`、端口和生产模式等 Docker 专用设置。
