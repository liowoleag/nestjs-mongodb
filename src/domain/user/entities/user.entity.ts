import { AggregateRoot } from '@shared/domain/aggregate-root';
import { UuidVO } from '@shared/domain/value-objects/uuid.vo';
import { EmailVO } from '../value-objects/email.vo';
import { PasswordVO } from '../value-objects/password.vo';
import { UserCreatedEvent } from '../events/user-created.event';

export interface UserProps {
  name: string;
  email: EmailVO;
  password: PasswordVO;
  isActive?: boolean;
}

export class User extends AggregateRoot {
  private _name: string;
  private _email: EmailVO;
  private _password: PasswordVO;
  private _isActive: boolean;

  constructor(props: UserProps, id?: UuidVO) {
    super(id);
    this._name = props.name;
    this._email = props.email;
    this._password = props.password;
    this._isActive = props.isActive ?? true;

    if (!id) {
      this.addDomainEvent(
        new UserCreatedEvent(this.id.value, this._email.value, this._name),
      );
    }
  }

  get name(): string {
    return this._name;
  }

  get email(): EmailVO {
    return this._email;
  }

  get password(): PasswordVO {
    return this._password;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  updateName(name: string): void {
    this._name = name;
    this.touch();
  }

  updateEmail(email: EmailVO): void {
    this._email = email;
    this.touch();
  }

  changePassword(newPassword: PasswordVO): void {
    this._password = newPassword;
    this.touch();
  }

  activate(): void {
    this._isActive = true;
    this.touch();
  }

  deactivate(): void {
    this._isActive = false;
    this.touch();
  }

  async validatePassword(plainPassword: string): Promise<boolean> {
    return this._password.compare(plainPassword);
  }

  static create(props: UserProps): User {
    return new User(props);
  }

  static reconstitute(props: UserProps, id: UuidVO): User {
    return new User(props, id);
  }
}