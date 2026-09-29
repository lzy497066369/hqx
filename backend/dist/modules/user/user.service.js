"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const upload_util_1 = require("../../common/utils/upload.util");
const password_util_1 = require("../../common/utils/password.util");
const user_repository_1 = require("../../infrastructure/database/repositories/user.repository");
const auth_service_1 = require("../auth/auth.service");
let UserService = class UserService {
    constructor(userRepository, authService) {
        this.userRepository = userRepository;
        this.authService = authService;
    }
    async getProfile(userId, portal, request) {
        return this.toProfile(await this.findUser(userId), portal, request);
    }
    async updateProfile(userId, input, portal, request) {
        const user = await this.findUser(userId);
        if (input.realName !== undefined) {
            user.realName = input.realName.trim();
        }
        if (input.username !== undefined) {
            const username = input.username.trim();
            if (username && username !== user.username) {
                const exists = await this.userRepository.findByUsername(username);
                if (exists && String(exists.id) !== String(user.id)) {
                    throw new common_1.BadRequestException('username already exists');
                }
            }
            user.username = username;
        }
        if (input.phone !== undefined) {
            const phone = this.toNullableString(input.phone);
            if (phone && phone !== user.phone) {
                const exists = await this.userRepository.findByPhone(phone);
                if (exists && String(exists.id) !== String(user.id)) {
                    throw new common_1.BadRequestException('phone already exists');
                }
            }
            user.phone = phone;
        }
        if (input.email !== undefined) {
            const email = this.toNullableString(input.email);
            if (email && email !== user.email) {
                const exists = await this.userRepository.findByEmail(email);
                if (exists && String(exists.id) !== String(user.id)) {
                    throw new common_1.BadRequestException('email already exists');
                }
            }
            user.email = email;
        }
        if (input.avatar !== undefined) {
            user.avatarPath = (0, upload_util_1.normalizeStoredUploadPath)(input.avatar);
        }
        if (input.introduction !== undefined) {
            user.remark = this.toNullableString(input.introduction);
        }
        return this.toProfile(await this.userRepository.save(user), portal, request);
    }
    async updatePassword(userId, input) {
        const user = await this.findUser(userId);
        if (!input.oldPassword?.trim() || !input.newPassword?.trim()) {
            throw new common_1.BadRequestException('password cannot be empty');
        }
        if (!(await (0, password_util_1.verifyPassword)(input.oldPassword.trim(), user.password))) {
            throw new common_1.BadRequestException('old password is incorrect');
        }
        user.password = await (0, password_util_1.hashPassword)(input.newPassword.trim());
        await this.userRepository.save(user);
    }
    async findUser(userId) {
        const user = await this.userRepository.findById(String(userId));
        if (!user) {
            throw new common_1.NotFoundException('user not found');
        }
        return user;
    }
    async toProfile(user, portal, request) {
        const access = await this.authService.resolvePortalAccess(user, portal ?? user.portalType);
        return {
            avatar: (0, upload_util_1.buildUploadPublicUrl)(user.avatarPath, request),
            email: user.email,
            homePath: access.homePath,
            id: Number(user.id),
            introduction: user.remark ?? null,
            permissions: access.permissions,
            phone: user.phone,
            portal,
            realName: user.realName,
            roleNames: access.roleNames,
            roles: access.roles,
            userId: Number(user.id),
            username: user.username,
        };
    }
    toNullableString(value) {
        if (value === undefined || value === null) {
            return null;
        }
        const text = value.trim();
        return text ? text : null;
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repository_1.UserRepository,
        auth_service_1.AuthService])
], UserService);
