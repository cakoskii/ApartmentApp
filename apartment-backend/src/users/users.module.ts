

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; 
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity'; 
import { Apartment } from '../apartments/entities/apartment.entity';
@Module({
  
  
  imports: [TypeOrmModule.forFeature([User, Apartment])], 
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], 
})
export class UsersModule {}