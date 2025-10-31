import { Module } from '@nestjs/common';
import { TokensService } from './tokens.service';
import { TokensController } from './tokens.controller';
import { ApiService } from './services/api.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  controllers: [TokensController],
  imports: [
    HttpModule.registerAsync({
      useFactory: () => ({
        baseURL: process.env.SWITCHEO_API_URL,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
  ],
  providers: [TokensService, ApiService],
})
export class TokensModule {}
