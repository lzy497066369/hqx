import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Request, Response } from 'express';

import { OperationLog } from '../../common/decorators/operation-log.decorator';
import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { AccessTokenGuard } from '../../common/guards/access-token.guard';
import { readCookie } from '../../common/utils/cookie.util';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @OperationLog({ module: '认证', action: '登录' })
  async login(
    @Body() dto: LoginDto,
    @Req() request: Request & { currentUser?: CurrentUser },
    @Res({ passthrough: true }) response: Response,
  ) {
    const session = await this.authService.login(dto);
    request.currentUser = session.user;
    response.cookie(
      process.env.SESSION_COOKIE_NAME ?? 'new_kjqb_refresh_token',
      session.refreshToken,
      {
        httpOnly: true,
        sameSite: 'lax',
        path: '/auth/refresh',
      },
    );

    return {
      accessToken: session.accessToken,
    };
  }

  @Get('codes')
  @UseGuards(AccessTokenGuard)
  codes(@Headers('authorization') authorization?: string) {
    const accessToken = this.extractBearerToken(authorization);
    if (!accessToken) {
      return [];
    }

    const user = this.authService.getCurrentUser(accessToken);
    return this.authService.getAccessCodes(user);
  }

  @Post('refresh')
  @OperationLog({ module: '认证', action: '刷新令牌' })
  refresh(
    @Req() request: Request & { currentUser?: CurrentUser },
    @Headers('cookie') cookieHeader?: string,
    @Res({ passthrough: true }) response?: Response,
  ) {
    const cookieName =
      process.env.SESSION_COOKIE_NAME ?? 'new_kjqb_refresh_token';
    const refreshToken = readCookie(cookieHeader, cookieName);
    const session = this.authService.refresh(refreshToken);
    request.currentUser = session.user;

    response?.cookie(cookieName, session.refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/auth/refresh',
    });

    return {
      accessToken: session.accessToken,
    };
  }

  @Post('logout')
  @OperationLog({ module: '认证', action: '退出登录' })
  logout(
    @Req() request: Request & { currentUser?: CurrentUser },
    @Headers('authorization') authorization?: string,
    @Headers('cookie') cookieHeader?: string,
    @Res({ passthrough: true }) response?: Response,
  ) {
    const accessToken = this.extractBearerToken(authorization);
    const cookieName =
      process.env.SESSION_COOKIE_NAME ?? 'new_kjqb_refresh_token';
    const refreshToken = readCookie(cookieHeader, cookieName);

    if (accessToken) {
      request.currentUser = this.authService.getCurrentUser(accessToken);
    }

    this.authService.logout(accessToken, refreshToken);
    response?.clearCookie(cookieName, {
      httpOnly: true,
      path: '/auth/refresh',
    });

    return null;
  }

  private extractBearerToken(authorization?: string): string | null {
    if (!authorization) {
      return null;
    }

    const [scheme, token] = authorization.split(' ');
    if (scheme !== 'Bearer' || !token) {
      return null;
    }

    return token;
  }
}
