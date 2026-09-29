export declare class TianyanchaApiCallLogEntity {
    id: string;
    apiCode: string;
    apiName: string;
    apiUrl: string;
    httpMethod: string;
    requestKeyword: null | string;
    requestParamsJson: null | string;
    requestBodyJson: null | string;
    requestHeadersMaskedJson: null | string;
    responseStatus: string;
    httpStatus: null | number;
    tycCode: null | string;
    tycMessage: null | string;
    responseJson: null | string;
    responseHash: null | string;
    enterpriseId: null | string;
    tycEnterpriseId: null | string;
    creditCode: null | string;
    companyName: null | string;
    durationMs: null | number;
    errorMessage: null | string;
    createdBy: null | string;
    createdAt: Date;
}
