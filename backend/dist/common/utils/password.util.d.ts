export declare function isPasswordHash(value: string): boolean;
export declare function hashPassword(password: string): Promise<string>;
export declare function verifyPassword(password: string, storedPassword: string): Promise<boolean>;
