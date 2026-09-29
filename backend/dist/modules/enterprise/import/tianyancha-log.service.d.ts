import { Repository } from 'typeorm';
import { TianyanchaApiCallLogEntity } from '../../../infrastructure/database/entities/tianyancha-api-call-log.entity';
export interface TianyanchaApiLogInput {
    apiCode: string;
    apiName: string;
    apiUrl: string;
    companyName?: null | string;
    createdBy?: null | string;
    creditCode?: null | string;
    durationMs?: null | number;
    enterpriseId?: null | string;
    errorMessage?: null | string;
    httpMethod: string;
    httpStatus?: null | number;
    requestBodyJson?: null | string;
    requestHeadersMaskedJson?: null | string;
    requestKeyword?: null | string;
    requestParamsJson?: null | string;
    responseHash?: null | string;
    responseJson?: null | string;
    responseStatus: string;
    tycCode?: null | string;
    tycEnterpriseId?: null | string;
    tycMessage?: null | string;
}
export declare class TianyanchaLogService {
    private readonly apiLogRepo;
    constructor(apiLogRepo: Repository<TianyanchaApiCallLogEntity>);
    createLog(input: TianyanchaApiLogInput): Promise<TianyanchaApiCallLogEntity>;
    bindEnterprise(logId: string, enterpriseId: string): Promise<void>;
}
