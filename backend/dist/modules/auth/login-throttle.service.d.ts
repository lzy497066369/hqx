export declare class LoginThrottleService {
    private readonly attempts;
    assertAllowed(keys: string[]): void;
    recordFailure(keys: string[]): void;
    clear(keys: string[]): void;
    private getActiveState;
}
