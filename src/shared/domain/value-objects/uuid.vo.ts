import { v4 as uuidv4, validate as uuidValidate } from 'uuid';

export class UuidVO {
  private readonly _value: string;

  constructor(value?: string) {
    this._value = value || uuidv4();
    this.validate();
  }

  private validate(): void {
    if (!uuidValidate(this._value)) {
      throw new Error(`Invalid UUID: ${this._value}`);
    }
  }

  get value(): string {
    return this._value;
  }

  equals(other: UuidVO): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }

  static generate(): UuidVO {
    return new UuidVO();
  }

  static fromString(value: string): UuidVO {
    return new UuidVO(value);
  }
}