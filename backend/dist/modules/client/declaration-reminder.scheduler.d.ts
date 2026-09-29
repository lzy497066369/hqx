import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ClientService } from './client.service';
export declare class DeclarationReminderScheduler implements OnModuleInit, OnModuleDestroy {
    private readonly clientService;
    private readonly logger;
    private running;
    private timer;
    constructor(clientService: ClientService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private tick;
}
