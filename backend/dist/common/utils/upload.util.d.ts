import type { Request } from 'express';
type UploadAreaDefinition = {
    allowedExtensions: readonly string[];
    code: string;
    directory: string;
    module: string;
    scene: string;
};
export declare function getUploadRootAbsolutePath(): string;
export declare function ensureUploadRootDirectory(): string;
export declare function createUploadFileName(originalName: string): string;
export declare function normalizeUploadOriginalName(originalName: string): string;
export declare function normalizeUploadFileOriginalName<T extends {
    originalname: string;
}>(file: T): T;
export declare function resolveUploadArea(moduleName?: string, sceneName?: string): UploadAreaDefinition;
export declare function resolveUploadAreaFromRequest(request: Request): UploadAreaDefinition;
export declare function buildUploadRelativeDirectory(area: UploadAreaDefinition, date?: Date): string;
export declare function ensureUploadAreaDirectory(area: UploadAreaDefinition, date?: Date): string;
export declare function normalizeStoredUploadPath(value?: null | string): null | string;
export declare function resolveStoredUploadAbsolutePath(value?: null | string): {
    absolutePath: string;
    storedPath: string;
};
export declare function buildUploadAccessPath(value?: null | string): null | string;
export declare function buildUploadPublicUrl(value: null | string | undefined, request?: Request): null | string;
export declare function isUploadExtensionAllowed(area: UploadAreaDefinition, originalName: string): boolean;
export declare function getUploadAllowedExtensions(area: UploadAreaDefinition): string[];
export {};
