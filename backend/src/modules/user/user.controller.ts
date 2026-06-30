import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';

import { AccessTokenGuard } from '../../common/guards/access-token.guard';
import { CurrentUser } from '../../common/interfaces/current-user.interface';
import { UpdatePasswordDto, UpdateProfileDto } from './dto';
import { UserService } from './user.service';

type RequestWithCurrentUser = {
  currentUser: CurrentUser;
};

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('info')
  @UseGuards(AccessTokenGuard)
  info(@Req() request: RequestWithCurrentUser) {
    return this.userService.getProfile(request.currentUser.id);
  }

  @Post('profile')
  @UseGuards(AccessTokenGuard)
  updateProfile(
    @Req() request: RequestWithCurrentUser,
    @Body() body: UpdateProfileDto,
  ) {
    return this.userService.updateProfile(request.currentUser.id, body);
  }

  @Post('password')
  @UseGuards(AccessTokenGuard)
  updatePassword(
    @Req() request: RequestWithCurrentUser,
    @Body() body: UpdatePasswordDto,
  ) {
    return this.userService.updatePassword(request.currentUser.id, body);
  }
}
