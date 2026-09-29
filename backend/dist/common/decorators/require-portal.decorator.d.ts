import type { PortalType } from '../types/portal-type';
export declare const REQUIRED_PORTALS_KEY = "required_portals";
export declare const RequirePortals: (...portals: PortalType[]) => import("@nestjs/common").CustomDecorator<string>;
