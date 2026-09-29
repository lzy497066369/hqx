import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
export declare class UserRepository {
    private readonly userRepo;
    constructor(userRepo: Repository<UserEntity>);
    findByUsername(username: string): Promise<UserEntity | null>;
    findByUsernameWithRelations(username: string): Promise<UserEntity | null>;
    findByPhone(phone: string): Promise<UserEntity | null>;
    findByEmail(email: string): Promise<UserEntity | null>;
    findByLoginAccountWithRelations(account: string): Promise<UserEntity | null>;
    findById(id: string): Promise<UserEntity | null>;
    save(user: UserEntity): Promise<UserEntity>;
}
