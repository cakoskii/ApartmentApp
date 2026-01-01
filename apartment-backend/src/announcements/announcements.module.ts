import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnnouncementsService } from './announcements.service';
import { AnnouncementsController } from './announcements.controller';
import { Announcement } from './entities/announcement.entity';
import { Apartment } from '../apartments/entities/apartment.entity'; 

@Module({
  // Hem Duyuru hem Daire tablosunu kullanacağız çünkü ilişki kuracağız
  imports: [TypeOrmModule.forFeature([Announcement, Apartment])], 
  controllers: [AnnouncementsController],
  providers: [AnnouncementsService],
})
export class AnnouncementsModule {}