import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserRepository } from '@domain/user/repositories/user-repository.interface';
import { User } from '@domain/user/entities/user.entity';
import { UserDocument, UserModel } from '../schemas/user.schema';
import { UuidVO } from '@shared/domain/value-objects/uuid.vo';
import { EmailVO } from '@domain/user/value-objects/email.vo';
import { PasswordVO } from '@domain/user/value-objects/password.vo';

@Injectable()
export class MongoUserRepository implements UserRepository {
  constructor(
    @InjectModel(UserModel.name)
    private readonly userModel: Model<UserDocument>,
  ) {}

  async findById(id: UuidVO): Promise<User | null> {
    const userDoc = await this.userModel.findById(id.value).exec();
    return userDoc ? this.toDomain(userDoc) : null;
  }

  async findByEmail(email: EmailVO): Promise<User | null> {
    const userDoc = await this.userModel.findOne({ email: email.value }).exec();
    return userDoc ? this.toDomain(userDoc) : null;
  }

  async existsByEmail(email: EmailVO): Promise<boolean> {
    const count = await this.userModel.countDocuments({ email: email.value }).exec();
    return count > 0;
  }

  async findAll(limit = 10, offset = 0): Promise<User[]> {
    const userDocs = await this.userModel
      .find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(offset)
      .exec();

    return userDocs.map(doc => this.toDomain(doc));
  }

  async save(user: User): Promise<User> {
    const existingUser = await this.userModel.findById(user.id.value).exec();
    
    if (existingUser) {
      // Update existing user
      existingUser.name = user.name;
      existingUser.email = user.email.value;
      existingUser.password = user.password.value;
      existingUser.isActive = user.isActive;
      existingUser.updatedAt = new Date();
      
      const savedDoc = await existingUser.save();
      return this.toDomain(savedDoc);
    } else {
      // Create new user
      const userDoc = new this.userModel({
        _id: user.id.value,
        name: user.name,
        email: user.email.value,
        password: user.password.value,
        isActive: user.isActive,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      });
      
      const savedDoc = await userDoc.save();
      return this.toDomain(savedDoc);
    }
  }

  async delete(id: UuidVO): Promise<void> {
    await this.userModel.findByIdAndDelete(id.value).exec();
  }

  private toDomain(doc: UserDocument): User {
    return User.reconstitute(
      {
        name: doc.name,
        email: new EmailVO(doc.email),
        password: PasswordVO.fromHash(doc.password),
        isActive: doc.isActive,
      },
      UuidVO.fromString(doc._id),
    );
  }
}