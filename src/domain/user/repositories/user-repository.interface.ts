import { BaseRepository } from '@shared/domain/repositories/base-repository.interface';
import { User } from '../entities/user.entity';
import { EmailVO } from '../value-objects/email.vo';

export interface UserRepository extends BaseRepository<User> {
  findByEmail(email: EmailVO): Promise<User | null>;
  existsByEmail(email: EmailVO): Promise<boolean>;
  findAll(limit?: number, offset?: number): Promise<User[]>;
}