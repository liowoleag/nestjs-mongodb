export class EmailVO {
  private readonly _value: string;

  constructor(value: string) {
    this._value = value.toLowerCase().trim();
    this.validate();
  }

  private validate(): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this._value)) {
      throw new Error(`Invalid email format: ${this._value}`);
    }
  }

  get value(): string {
    return this._value;
  }

  equals(other: EmailVO): boolean {
    return this._value === other._value;
  }

  toString(): string {
    return this._value;
  }
}