import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module'; 
import { AuthModule } from './auth/auth.module';
import { ApartmentsModule } from './apartments/apartments.module';
import { PaymentsModule } from './payments/payments.module';
import { AnnouncementsModule } from './announcements/announcements.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres', 
      database: 'apartment_db',
      entities: [], 
      autoLoadEntities: true, 
      synchronize: true, 
    }),
    UsersModule,
    AuthModule,
    ApartmentsModule,
    PaymentsModule,
    AnnouncementsModule, 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}