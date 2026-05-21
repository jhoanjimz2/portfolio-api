import { Module }           from '@nestjs/common';
import { ConfigModule }     from '@nestjs/config';
import { ThrottlerModule }  from '@nestjs/throttler';
import { PrismaModule }     from './prisma/prisma.module';
import { ContactModule }    from './modules/contact/contact.module';
import { HealthController } from './modules/health/health.controller';
import configuration        from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 10,
    }]),
    PrismaModule,
    ContactModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}