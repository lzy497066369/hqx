export type CrmExecutionNameParseResult = {
    intellectualPropertyCount: null | number;
    projectCodes: string[];
};
export declare function parseCrmExecutionOrderName(executionOrderName: string): CrmExecutionNameParseResult;
export declare const CRM_PROJECT_CODES: {
    readonly GAOXIN: "QUAL_HIGH_TECH_ENTERPRISE_NATIONAL";
    readonly TECH_SME: "QUAL_TECH_SME_PROVINCIAL";
};
