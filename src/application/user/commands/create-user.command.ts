import { Command } from '@shared/application/command/command.interface';

export class CreateUserCommand implements Command {
  constructor(
    public readonly name: string,
    public readonly email: string,
    public readonly password: string,
  ) {}
}