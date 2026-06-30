import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { UserEntity } from '../../infrastructure/database/entities/user.entity';
import { UserRepository } from '../../infrastructure/database/repositories/user.repository';
import { UpdatePasswordDto, UpdateProfileDto } from './dto';

export type UserProfile = CurrentUser & {
  introduction: string | null;
};

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getProfile(userId: number): Promise<UserProfile> {
    return this.toProfile(await this.findUser(userId));
  }

  async updateProfile(
    userId: number,
    input: UpdateProfileDto,
  ): Promise<UserProfile> {
    const user = await this.findUser(userId);

    if (input.realName !== undefined) {
      user.realName = input.realName.trim();
    }
    if (input.username !== undefined) {
      const username = input.username.trim();
      if (username && username !== user.username) {
        const exists = await this.userRepository.findByUsername(username);
        if (exists && String(exists.id) !== String(user.id)) {
          throw new BadRequestException('username already exists');
        }
      }
      user.username = username;
    }
    if (input.phone !== undefined) {
      user.phone = this.toNullableString(input.phone);
    }
    if (input.email !== undefined) {
      user.email = this.toNullableString(input.email);
    }
    if (input.introduction !== undefined) {
      user.remark = this.toNullableString(input.introduction);
    }

    return this.toProfile(await this.userRepository.save(user));
  }

  async updatePassword(
    userId: number,
    input: UpdatePasswordDto,
  ): Promise<void> {
    const user = await this.findUser(userId);

    if (!input.oldPassword?.trim() || !input.newPassword?.trim()) {
      throw new BadRequestException('password cannot be empty');
    }
    if (user.password !== input.oldPassword.trim()) {
      throw new BadRequestException('old password is incorrect');
    }

    user.password = input.newPassword.trim();
    await this.userRepository.save(user);
  }

  private async findUser(userId: number): Promise<UserEntity> {
    const user = await this.userRepository.findById(String(userId));
    if (!user) {
      throw new NotFoundException('user not found');
    }
    return user;
  }

  private toProfile(user: UserEntity): UserProfile {
    const roleNames =
      user.userRoles
        ?.map((item) => item.role?.name)
        .filter((item): item is string => Boolean(item)) ?? [];

    return {
      email: user.email,
      homePath: user.homePath ?? undefined,
      id: Number(user.id),
      introduction: user.remark ?? null,
      permissions: [],
      phone: user.phone,
      realName: user.realName,
      roleNames,
      roles:
        user.userRoles
          ?.map((item) => item.role?.code)
          .filter((item): item is string => Boolean(item)) ?? [],
      username: user.username,
    };
  }

  private toNullableString(value?: string | null): string | null {
    if (value === undefined || value === null) {
      return null;
    }

    const text = value.trim();
    return text ? text : null;
  }
}
