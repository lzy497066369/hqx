"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const node_path_1 = require("node:path");
const app_module_1 = require("./app.module");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
const response_interceptor_1 = require("./common/interceptors/response.interceptor");
const upload_util_1 = require("./common/utils/upload.util");
function resolveCorsOrigins() {
    const configuredOrigins = (process.env.CORS_ORIGINS ?? '')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
    if (configuredOrigins.length > 0) {
        return configuredOrigins;
    }
    if (process.env.NODE_ENV !== 'production') {
        return [
            'http://127.0.0.1:5998',
            'http://127.0.0.1:5999',
            'http://localhost:5998',
            'http://localhost:5999',
        ];
    }
    return false;
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        cors: {
            credentials: true,
            origin: resolveCorsOrigins(),
        },
        rawBody: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        forbidUnknownValues: false,
        transform: true,
        whitelist: true,
    }));
    app.useGlobalInterceptors(new response_interceptor_1.ResponseInterceptor());
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
    const uploadRoot = (0, upload_util_1.ensureUploadRootDirectory)() || (0, upload_util_1.getUploadRootAbsolutePath)();
    app.useStaticAssets((0, node_path_1.join)(uploadRoot, 'policy'), {
        prefix: '/uploads/policy/',
    });
    app.useStaticAssets((0, node_path_1.join)(uploadRoot, 'user', 'avatar'), {
        prefix: '/uploads/user/avatar/',
    });
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle('new_kjqb backend')
        .setDescription('Backend API for new_kjqb')
        .setVersion('1.0.0')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup('docs', app, document);
    const port = Number(process.env.PORT ?? 3000);
    await app.listen(port);
}
bootstrap();
