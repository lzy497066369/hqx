import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PolicyCollectService } from './collect.service';
export declare class PolicyCollectScheduler implements OnModuleInit, OnModuleDestroy {
    private readonly collectService;
    private readonly logger;
    private timer;
    private running;
    constructor(collectService: PolicyCollectService);
    onModuleInit(): void;
    onModuleDestroy(): void;
    private tick;
}
