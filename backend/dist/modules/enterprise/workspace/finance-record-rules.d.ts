export type FinanceAmountUnit = 'thousand_yuan' | 'ten_thousand_yuan' | 'yuan';
export declare function normalizeFinanceYear(value: unknown): string;
export declare function normalizeFinanceAmountUnit(value: unknown): FinanceAmountUnit | null;
export declare function normalizeFinanceAmount(value: unknown, sourceUnit?: FinanceAmountUnit | null): null | number;
export declare function normalizeFinanceFileClass(value: unknown): null | number;
export declare function normalizeFinanceTaxCategory(value: unknown): null | string;
