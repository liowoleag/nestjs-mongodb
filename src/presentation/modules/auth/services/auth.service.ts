import { Injectable, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserRepository } from '@domain/user/repositories/user-repository.interface';
import { EmailVO } from '@domain/user/value-objects/email.vo';
import { UnauthorizedException } from '@shared/application/exceptions/application.exception';

@Injectable()
export class AuthService {
  constructor(
    @Inject('UserRepository')
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const emailVO = new EmailVO(email);
    const user = await this.userRepository.findByEmail(emailVO);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await user.validatePassword(password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id.value,
      email: user.email.value,
      name: user.name,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id.value,
        name: user.name,
        email: user.email.value,
      },
    };
  }

  async validateUser(userId: string) {
    const user = await this.userRepository.findById(
      new (await import('@shared/domain/value-objects/uuid.vo')).UuidVO(userId),
    );

    if (!user || !user.isActive) {
      return null;
    }

    return {
      id: user.id.value,
      name: user.name,
      email: user.email.value,
    };
  }
}