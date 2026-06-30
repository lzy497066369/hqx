import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({ example: '张三' })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  realName?: string;

  @ApiPropertyOptional({ example: 'zhangsan' })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  username?: string;

  @ApiPropertyOptional({ example: '13800138000' })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  phone?: string | null;

  @ApiPropertyOptional({ example: 'user@example.com' })
  @IsOptional()
  @IsString()
  @MaxLength(128)
  email?: string | null;

  @ApiPropertyOptional({ example: '负责项目申报与资料整理' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  introduction?: string | null;
}

export class UpdatePasswordDto {
  @ApiPropertyOptional({ example: '123456' })
  @IsString()
  @MinLength(4)
  @MaxLength(128)
  oldPassword!: string;

  @ApiPropertyOptional({ example: 'new-password' })
  @IsString()
  @MinLength(4)
  @MaxLength(128)
  newPassword!: string;
}
