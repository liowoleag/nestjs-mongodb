import { UuidVO } from '../value-objects/uuid.vo';

export abstract class BaseEntity {
  protected readonly _id: UuidVO;
  protected readonly _createdAt: Date;
  protected _updatedAt: Date;

  constructor(id?: UuidVO) {
    this._id = id || UuidVO.generate();
    this._createdAt = new Date();
    this._updatedAt = new Date();
  }

  get id(): UuidVO {
    return this._id;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  protected touch(): void {
    this._updatedAt = new Date();
  }

  equals(other: BaseEntity): boolean {
    return this._id.equals(other._id);
  }
}