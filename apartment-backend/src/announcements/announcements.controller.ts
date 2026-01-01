import { Controller, Get, Post, Body, Param, Delete, Patch, UseGuards } from '@nestjs/common';
import { AnnouncementsService } from './announcements.service';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../common/enums/role.enum';


@Controller('announcements')
@UseGuards(JwtAuthGuard, RolesGuard) //  Bu controller artık token ister
export class AnnouncementsController {
  constructor(private readonly announcementsService: AnnouncementsService) {}

    @Post()
  @Roles(Role.ADMIN) //  sadece admin ekler
  create(@Body() dto: CreateAnnouncementDto) {
    return this.announcementsService.create(dto);
  }

  @Get()
  //  herkes görebilir (admin/user). Token istiyor çünkü controller seviyesinde JwtAuthGuard var.
  findAll() {
    return this.announcementsService.findAll();
  }

  @Patch(':id')
  @Roles(Role.ADMIN) //  sadece admin günceller
  update(@Param('id') id: string, @Body() dto: UpdateAnnouncementDto) {
    return this.announcementsService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN) //  sadece admin siler
  remove(@Param('id') id: string) {
    return this.announcementsService.remove(id);
  }
}

