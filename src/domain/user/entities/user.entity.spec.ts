import { User } from './user.entity';
import { EmailVO } from '../value-objects/email.vo';
import { PasswordVO } from '../value-objects/password.vo';
import { UuidVO } from '@shared/domain/value-objects/uuid.vo';

describe('User Entity', () => {
  const validProps = {
    name: 'John Doe',
    email: new EmailVO('john.doe@example.com'),
    password: new PasswordVO('SecurePass123'),
  };

  describe('create', () => {
    it('should create a user with valid properties', () => {
      const user = User.create(validProps);

      expect(user.name).toBe(validProps.name);
      expect(user.email.value).toBe(validProps.email.value);
      expect(user.isActive).toBe(true);
      expect(user.id).toBeInstanceOf(UuidVO);
      expect(user.domainEvents).toHaveLength(1);
      expect(user.domainEvents[0].eventName).toBe('UserCreated');
    });

    it('should create an inactive user when specified', () => {
      const user = User.create({
        ...validProps,
        isActive: false,
      });

      expect(user.isActive).toBe(false);
    });
  });

  describe('reconstitute', () => {
    it('should reconstitute a user without domain events', () => {
      const id = UuidVO.generate();
      const user = User.reconstitute(validProps, id);

      expect(user.id).toBe(id);
      expect(user.domainEvents).toHaveLength(0);
    });
  });

  describe('updateName', () => {
    it('should update user name', () => {
      const user = User.create(validProps);
      const newName = 'Jane Doe';

      user.updateName(newName);

      expect(user.name).toBe(newName);
    });
  });

  describe('activate/deactivate', () => {
    it('should activate user', () => {
      const user = User.create({
        ...validProps,
        isActive: false,
      });

      user.activate();

      expect(user.isActive).toBe(true);
    });

    it('should deactivate user', () => {
      const user = User.create(validProps);

      user.deactivate();

      expect(user.isActive).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should validate correct password', async () => {
      const plainPassword = 'SecurePass123';
      const user = User.create({
        ...validProps,
        password: new PasswordVO(plainPassword),
      });

      const isValid = await user.validatePassword(plainPassword);

      expect(isValid).toBe(true);
    });

    it('should reject incorrect password', async () => {
      const user = User.create(validProps);

      const isValid = await user.validatePassword('WrongPassword');

      expect(isValid).toBe(false);
    });
  });
});