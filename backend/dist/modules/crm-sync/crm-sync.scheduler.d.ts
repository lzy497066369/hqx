import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CrmSyncService } from './crm-sync.service';
export declare class CrmSyncScheduler implements OnModuleDestroy, OnModuleInit {
    private readonly configService;
    private readonly crmSyncService;
    private readonly logger;
    private running;
    private timer;
    constructor(configService: ConfigService, crmSyncService: CrmSyncService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private tick;
    private pollIntervalMs;
    private positiveIntegerConfig;
    private nonNegativeIntegerConfig;
}
