import type { Request, Response } from 'express';
type StoredUploadFile = {
    filename: string;
    originalname: string;
    path?: string;
    size: number;
};
export declare class UploadController {
    uploadStream(request: Request, moduleName: string, sceneName: string, filename: string): Promise<{
        module: string;
        name: string;
        path: string;
        scene: string;
        size: number;
        streamUrl: string;
        url: string | null;
    }>;
    downloadStream(params: Record<string, string>, response: Response): Promise<void>;
    uploadDefault(file: StoredUploadFile, request: Request, moduleName?: string, sceneName?: string): {
        module: string;
        name: string;
        path: string;
        scene: string;
        size: number;
        url: string | null;
    };
    uploadByArea(file: StoredUploadFile, request: Request, moduleName: string, sceneName: string): {
        module: string;
        name: string;
        path: string;
        scene: string;
        size: number;
        url: string | null;
    };
    private buildUploadResponse;
    private resolveContentType;
    private isSharedStreamPath;
    private createSizeLimitedStream;
    private buildStreamPublicUrl;
}
export {};
