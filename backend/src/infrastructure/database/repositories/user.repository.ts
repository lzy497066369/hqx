import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UserEntity } from '../entities/user.entity';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
  ) {}

  findByUsername(username: string): Promise<UserEntity | null> {
    return this.userRepo.findOne({
      where: { username },
    });
  }

  findByUsernameWithRelations(username: string): Promise<UserEntity | null> {
    return this.userRepo.findOne({
      relations: {
        userRoles: {
          role: {
            rolePermissions: {
              permission: true,
            },
          },
        },
      },
      where: { username },
    });
  }

  findById(id: string): Promise<UserEntity | null> {
    return this.userRepo.findOne({
      relations: {
        userRoles: {
          role: {
            rolePermissions: {
              permission: true,
            },
          },
        },
      },
      where: { id },
    });
  }

  async save(user: UserEntity): Promise<UserEntity> {
    return this.userRepo.save(user);
  }
}
