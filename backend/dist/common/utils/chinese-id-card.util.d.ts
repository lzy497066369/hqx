export type ChineseIdCardIdentity = {
    age: number;
    ageRange: 1 | 2 | 3 | 4;
    birthDate: string;
    gender: 1 | 2;
};
export declare function normalizeChineseIdCard(value?: null | string): null | string;
export declare function parseChineseIdCard(value?: null | string, referenceDate?: Date): ChineseIdCardIdentity | null;
