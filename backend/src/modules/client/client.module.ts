import { Module } from '@nestjs/common';

import { DatabaseModule } from '../../infrastructure/database/database.module';
import { AiModule } from '../ai/ai.module';
import { AuthModule } from '../auth/auth.module';
import { EnterpriseProfileModule } from '../enterprise/profile/profile.module';
import { ClientController } from './client.controller';
import { DeclarationReminderScheduler } from './declaration-reminder.scheduler';
import { ClientService } from './client.service';

@Module({
  imports: [AiModule, AuthModule, DatabaseModule, EnterpriseProfileModule],
  controllers: [ClientController],
  exports: [ClientService],
  providers: [ClientService, DeclarationReminderScheduler],
})
export class ClientModule {}
