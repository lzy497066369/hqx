import { Module } from '@nestjs/common';

import { DatabaseModule } from '../../infrastructure/database/database.module';
import { MemorySessionStore } from '../../infrastructure/cache/memory-session.store';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { SessionStore } from './session-store.port';

@Module({
  imports: [DatabaseModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    MemorySessionStore,
    {
      provide: SessionStore,
      useExisting: MemorySessionStore,
    },
  ],
  exports: [AuthService, SessionStore],
})
export class AuthModule {}
