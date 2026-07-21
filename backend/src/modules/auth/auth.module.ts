import { Module } from '@nestjs/common';

import { DatabaseModule } from '../../infrastructure/database/database.module';
import { MemorySessionStore } from '../../infrastructure/cache/memory-session.store';
import { PermissionGuard } from '../../common/guards/permission.guard';
import { PortalGuard } from '../../common/guards/portal.guard';
import { IamCompanyScopeService } from '../../common/auth/iam-company-scope.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { LoginThrottleService } from './login-throttle.service';
import { SessionStore } from './session-store.port';

@Module({
  imports: [DatabaseModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    LoginThrottleService,
    MemorySessionStore,
    PermissionGuard,
    PortalGuard,
    IamCompanyScopeService,
    {
      provide: SessionStore,
      useExisting: MemorySessionStore,
    },
  ],
  exports: [
    AuthService,
    IamCompanyScopeService,
    PermissionGuard,
    PortalGuard,
    SessionStore,
  ],
})
export class AuthModule {}
