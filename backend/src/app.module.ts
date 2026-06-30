import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppConfigModule } from './config/app-config.module';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { MenuModule } from './modules/menu/menu.module';
import { SystemDeptModule } from './modules/system/dept/dept.module';
import { SystemMenuModule } from './modules/system/menu/menu.module';
import { SystemOperationLogModule } from './modules/system/operation-log/operation-log.module';
import { SystemRoleModule } from './modules/system/role/role.module';
import { SystemUserModule } from './modules/system/user/user.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AppConfigModule,
    TypeOrmModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: () => ({
        autoLoadEntities: true,
        charset: 'utf8mb4',
        database: process.env.DB_DATABASE,
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        host: process.env.DB_HOST,
        logging: false,
        timezone: '+08:00',
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT ?? 3306),
        synchronize: false,
        type: 'mysql',
        username: process.env.DB_USERNAME,
      }),
    }),
    HealthModule,
    AuthModule,
    UserModule,
    MenuModule,
    SystemUserModule,
    SystemRoleModule,
    SystemMenuModule,
    SystemDeptModule,
    SystemOperationLogModule,
  ],
})
export class AppModule {}
