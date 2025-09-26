import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MongooseModule } from '@nestjs/mongoose';

import { UserController } from './controllers/user.controller';
import { UserModel, UserSchema } from '@infrastructure/database/schemas/user.schema';
import { MongoUserRepository } from '@infrastructure/database/repositories/user.repository';

// Command Handlers
import { CreateUserHandler } from '@application/user/commands/create-user.handler';

// Query Handlers
import { GetUserByIdHandler } from '@application/user/queries/get-user-by-id.handler';

const commandHandlers = [CreateUserHandler];
const queryHandlers = [GetUserByIdHandler];

@Module({
  imports: [
    CqrsModule,
    MongooseModule.forFeature([
      { name: UserModel.name, schema: UserSchema }
    ]),
  ],
  controllers: [UserController],
  providers: [
    ...commandHandlers,
    ...queryHandlers,
    {
      provide: 'UserRepository',
      useClass: MongoUserRepository,
    },
  ],
  exports: ['UserRepository'],
})
export class UserModule {}