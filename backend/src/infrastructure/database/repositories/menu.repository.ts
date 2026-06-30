import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { MenuEntity } from '../entities/menu.entity';

@Injectable()
export class MenuRepository {
  constructor(
    @InjectRepository(MenuEntity)
    private readonly menuRepo: Repository<MenuEntity>,
  ) {}

  async findAll(): Promise<MenuEntity[]> {
    return this.menuRepo.find({
      order: {
        orderNum: 'ASC',
        id: 'ASC',
      },
    });
  }
}
