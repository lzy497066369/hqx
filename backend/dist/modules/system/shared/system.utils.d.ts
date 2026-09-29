import { type PortalType } from '../../../common/types/portal-type';
export type TreeNodeLike = {
    id: string;
    parentId: string | null;
    [key: string]: any;
};
export declare function toStringId(value: unknown): string;
export declare function toNullableString(value: unknown): string | null;
export declare function toNumber(value: unknown, fallback?: number): number;
export declare function normalizeArray(value: unknown): string[];
export declare function normalizePortalType(value: unknown, fallback?: PortalType): PortalType;
export declare function resolveManagedPortalType(value: unknown, currentPortal: PortalType): PortalType;
export declare function buildTree<T extends TreeNodeLike>(rows: T[], sortBy: (left: T, right: T) => number): Array<T & {
    children?: Array<T & {
        children?: any[];
    }>;
}>;
