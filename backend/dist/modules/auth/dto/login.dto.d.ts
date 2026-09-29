import type { AuthPortal } from '../auth.types';
export declare class LoginDto {
    username: string;
    password: string;
    portal?: AuthPortal;
    appCode?: string;
}
