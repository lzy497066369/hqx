import { ConfigService } from '@nestjs/config';
import { TianyanchaLogService } from './tianyancha-log.service';
type TianyanchaRequestOptions = {
    actor?: null | string;
    apiCode: string;
    apiName: string;
    companyName?: null | string;
    creditCode?: null | string;
    keyword?: null | string;
    method?: 'GET' | 'POST';
    params?: Record<string, null | string | undefined>;
    pathEnv: string;
    tycEnterpriseId?: null | string;
};
type TianyanchaResponse<T> = {
    data: T;
    logId: string;
};
export declare class TianyanchaClientService {
    private readonly configService;
    private readonly logService;
    constructor(configService: ConfigService, logService: TianyanchaLogService);
    request<T = unknown>(options: TianyanchaRequestOptions): Promise<TianyanchaResponse<T>>;
    private buildUrl;
    private getRequiredConfig;
    private maskToken;
    private parseJsonOrNull;
    private resolveResponseStatus;
    private resolveErrorStatus;
    private isFailurePayload;
    private pickString;
}
export {};
