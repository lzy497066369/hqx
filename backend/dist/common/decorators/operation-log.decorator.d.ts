export declare const OPERATION_LOG_KEY = "operation_log";
export type OperationLogMeta = {
    action: string;
    module: string;
};
export declare const OperationLog: (meta: OperationLogMeta) => import("@nestjs/common").CustomDecorator<string>;
