import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { ThrottlerModule } from '@nestjs/throttler';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { CqrsModule } from '@nestjs/cqrs';

import { DatabaseModule } from '@infrastructure/database/database.module';
import { LoggerModule } from '@infrastructure/logger/logger.module';
import { UserModule } from '@presentation/modules/user/user.module';
import { AuthModule } from '@presentation/modules/auth/auth.module';
import { HealthModule } from '@presentation/modules/health/health.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Database
    DatabaseModule,

    // Cache (opcional - comentar si no tienes Redis)
    // CacheModule.register({
    //   isGlobal: true,
    //   ttl: 300, // 5 minutes
    // }),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 10,
      },
    ]),

    // Event system
    EventEmitterModule.forRoot(),

    // CQRS
    CqrsModule,

    // Logger
    LoggerModule,

    // Feature modules
    HealthModule,
    AuthModule,
    UserModule,
  ],
})
export class AppModule {}