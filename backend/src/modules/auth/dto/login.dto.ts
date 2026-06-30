import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin' })
  @IsString({ message: '账号格式不正确' })
  @MinLength(2, { message: '账号长度不能少于 2 位' })
  @MaxLength(64, { message: '账号长度不能超过 64 位' })
  username!: string;

  @ApiProperty({ example: '123456' })
  @IsString({ message: '密码格式不正确' })
  @MinLength(4, { message: '密码长度不能少于 4 位' })
  @MaxLength(128, { message: '密码长度不能超过 128 位' })
  password!: string;
}
