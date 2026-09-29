import type { Request } from 'express';
import { CurrentUser } from '../../common/interfaces/current-user.interface';
import type { PortalType } from '../../common/types/portal-type';
import { UserRepository } from '../../infrastructure/database/repositories/user.repository';
import { AuthService } from '../auth/auth.service';
import { UpdatePasswordDto, UpdateProfileDto } from './dto';
export type UserProfile = CurrentUser & {
    avatar: null | string;
    introduction: string | null;
    userId: number;
};
export declare class UserService {
    private readonly userRepository;
    private readonly authService;
    constructor(userRepository: UserRepository, authService: AuthService);
    getProfile(userId: number, portal?: PortalType, request?: Request): Promise<UserProfile>;
    updateProfile(userId: number, input: UpdateProfileDto, portal?: PortalType, request?: Request): Promise<UserProfile>;
    updatePassword(userId: number, input: UpdatePasswordDto): Promise<void>;
    private findUser;
    private toProfile;
    private toNullableString;
}
