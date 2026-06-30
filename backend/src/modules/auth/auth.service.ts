import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { SessionRecord } from '../../common/interfaces/session-record.interface';
import { UserRepository } from '../../infrastructure/database/repositories/user.repository';
import { LoginDto } from './dto/login.dto';
import { SessionStore } from './session-store.port';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly sessionStore: SessionStore,
  ) {}

  async login(dto: LoginDto): Promise<SessionRecord> {
    const user = await this.userRepository.findByUsernameWithRelations(
      dto.username,
    );
    if (!user || user.password !== dto.password) {
      throw new UnauthorizedException('用户名或密码错误');
    }

    const roles =
      user.userRoles
        ?.map((item) => item.role)
        .filter(
          (item): item is NonNullable<typeof item> =>
            Boolean(item) && item.status === 1,
        )
        .map((item) => item.code) ?? [];
    const permissions =
      user.userRoles?.reduce<string[]>((codes, item) => {
        const rolePermissions = item.role?.rolePermissions ?? [];
        rolePermissions.forEach((rolePermission) => {
          if (rolePermission.permission && rolePermission.permission.status === 1) {
            codes.push(rolePermission.permission.code);
          }
        });

        return codes;
      }, []) ?? [];

    return this.sessionStore.createSession({
      email: user.email,
      homePath: user.homePath ?? undefined,
      id: Number(user.id),
      permissions: [...new Set(permissions)],
      phone: user.phone,
      realName: user.realName,
      roleNames:
        user.userRoles
          ?.map((item) => item.role?.name)
          .filter((item): item is string => Boolean(item)) ?? [],
      roles: [...new Set(roles)],
      username: user.username,
    });
  }

  refresh(refreshToken: string | null): SessionRecord {
    if (!refreshToken) {
      throw new BadRequestException('缺少刷新令牌');
    }

    const session = this.sessionStore.rotateSession(refreshToken);
    if (!session) {
      throw new UnauthorizedException('刷新令牌无效或已过期');
    }

    return session;
  }

  logout(accessToken: string | null, refreshToken: string | null): void {
    if (accessToken) {
      this.sessionStore.revokeByAccessToken(accessToken);
    }

    if (refreshToken) {
      this.sessionStore.revokeByRefreshToken(refreshToken);
    }
  }

  getCurrentUser(accessToken: string): CurrentUser {
    const session = this.sessionStore.findByAccessToken(accessToken);
    if (!session) {
      throw new UnauthorizedException('访问令牌无效或已过期');
    }

    return session.user;
  }

  getAccessCodes(user: CurrentUser): string[] {
    return user.permissions ?? [];
  }
}
