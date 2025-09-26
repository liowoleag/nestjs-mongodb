import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const host = configService.get('DATABASE_HOST', 'localhost');
        const port = configService.get('DATABASE_PORT', '27017');
        const database = configService.get('DATABASE_NAME', 'robust_app');
        const username = configService.get('DATABASE_USERNAME');
        const password = configService.get('DATABASE_PASSWORD');
        
        let uri = `mongodb://${host}:${port}/${database}`;
        
        if (username && password) {
          uri = `mongodb://${username}:${password}@${host}:${port}/${database}`;
        }
        
        return {
          uri,
          useNewUrlParser: true,
          useUnifiedTopology: true,
        };
      },
      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}