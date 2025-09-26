import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { CreateUserCommand } from './create-user.command';
import { User } from '@domain/user/entities/user.entity';
import { UserRepository } from '@domain/user/repositories/user-repository.interface';
import { EmailVO } from '@domain/user/value-objects/email.vo';
import { PasswordVO } from '@domain/user/value-objects/password.vo';
import { ConflictException } from '@shared/application/exceptions/application.exception';

@CommandHandler(CreateUserCommand)
export class CreateUserHandler implements ICommandHandler<CreateUserCommand> {
  constructor(
    @Inject('UserRepository')
    private readonly userRepository: UserRepository,
  ) {}

  async execute(command: CreateUserCommand): Promise<string> {
    const email = new EmailVO(command.email);
    
    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Create new user
    const password = new PasswordVO(command.password);
    const user = User.create({
      name: command.name,
      email,
      password,
    });

    // Save user
    await this.userRepository.save(user);

    return user.id.value;
  }
}