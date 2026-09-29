import type { Request } from 'express';
import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { UpdatePasswordDto, UpdateProfileDto } from './dto';
import { UserService } from './user.service';
type RequestWithCurrentUser = Request & {
    currentUser: CurrentUser;
};
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    info(request: RequestWithCurrentUser): Promise<import("./user.service").UserProfile>;
    updateProfile(request: RequestWithCurrentUser, body: UpdateProfileDto): Promise<import("./user.service").UserProfile>;
    updatePassword(request: RequestWithCurrentUser, body: UpdatePasswordDto): Promise<void>;
}
export {};
