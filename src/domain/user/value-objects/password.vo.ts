import * as bcrypt from 'bcrypt';

export class PasswordVO {
  private readonly _value: string;

  constructor(value: string, isHashed = false) {
    if (isHashed) {
      this._value = value;
    } else {
      this.validatePlainPassword(value);
      this._value = this.hashPassword(value);
    }
  }

  private validatePlainPassword(password: string): void {
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      throw new Error('Password must contain at least one lowercase letter, one uppercase letter, and one number');
    }
  }

  private hashPassword(password: string): string {
    return bcrypt.hashSync(password, 12);
  }

  get value(): string {
    return this._value;
  }

  async compare(plainPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, this._value);
  }

  static fromHash(hashedPassword: string): PasswordVO {
    return new PasswordVO(hashedPassword, true);
  }
}