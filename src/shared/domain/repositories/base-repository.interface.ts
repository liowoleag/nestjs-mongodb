import { UuidVO } from '../value-objects/uuid.vo';

export interface BaseRepository<T> {
  findById(id: UuidVO): Promise<T | null>;
  save(entity: T): Promise<T>;
  delete(id: UuidVO): Promise<void>;
}