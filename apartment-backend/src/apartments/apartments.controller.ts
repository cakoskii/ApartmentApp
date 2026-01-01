import {
  Controller, 
  Get,        
  Post,       
  Body,       
  Patch,      
  Param,      
  Delete,     
  UseGuards,  
} from '@nestjs/common';

import { ApartmentsService } from './apartments.service'; 
import { CreateApartmentDto } from './dto/create-apartment.dto'; 
import { UpdateApartmentDto } from './dto/update-apartment.dto'; 

import { JwtAuthGuard } from '../auth/jwt-auth.guard'; 
import { RolesGuard } from '../auth/roles.guard'; 
import { Roles } from '../auth/roles.decorator'; 
import { Role } from '../common/enums/role.enum'; 

@Controller('apartments') 
@UseGuards(JwtAuthGuard, RolesGuard) 
export class ApartmentsController {
  constructor(private readonly apartmentsService: ApartmentsService) {}

  @Post() 
  @Roles(Role.ADMIN) 
  create(@Body() createApartmentDto: CreateApartmentDto) {
    return this.apartmentsService.create(createApartmentDto);
  }

  @Get() 
  
  findAll() {
    return this.apartmentsService.findAll();
  }

  @Get(':id') 
  findOne(@Param('id') id: string) {
    return this.apartmentsService.findOne(id);
  }

  @Patch(':id') 
  @Roles(Role.ADMIN) 
  update(@Param('id') id: string, @Body() updateApartmentDto: UpdateApartmentDto) {
    return this.apartmentsService.update(id, updateApartmentDto);
  }

  @Delete(':id') 
  @Roles(Role.ADMIN) 
  remove(@Param('id') id: string) {
    return this.apartmentsService.remove(id);
  }
}
