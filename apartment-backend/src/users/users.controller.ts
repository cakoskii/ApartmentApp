

import {
  Controller,
  Get,
  Patch,
  Param,
  Delete,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';

import { UsersService } from './users.service'; 
import { UpdateUserDto } from './dto/update-user.dto'; 
import { AssignApartmentDto } from './dto/assign-apartment.dto';

import { JwtAuthGuard } from '../auth/jwt-auth.guard'; 
import { RolesGuard } from '../auth/roles.guard'; 
import { Roles } from '../auth/roles.decorator'; 
import { Role } from '../common/enums/role.enum'; 

@Controller('users') 
@UseGuards(JwtAuthGuard, RolesGuard) 
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  
  @Get('me')
  getMe(@Req() req: Request) {
    const user: any = (req as any).user;
    return this.usersService.findOneSafe(user.userId);
  }

  
  @Patch('me')
  updateMe(@Req() req: Request, @Body() dto: UpdateUserDto) {
    const user: any = (req as any).user;
    return this.usersService.update(user.userId, dto);
  }

  
  @Delete('me')
  removeMe(@Req() req: Request) {
    const user: any = (req as any).user;
    return this.usersService.remove(user.userId);
  }

  
   
  @Get()
  @Roles(Role.ADMIN)
  findAllSafe() {
    return this.usersService.findAllSafe();
  }

  
  @Patch(':id') 
  @Roles(Role.ADMIN)
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  
  

  @Delete(":id")
  @Roles(Role.ADMIN)
  remove(@Param("id") id: string) {
    return this.usersService.remove(id);
  }


@Patch(':id/apartment')
@UseGuards(JwtAuthGuard, RolesGuard) 
@Roles(Role.ADMIN) 
assignApartment(
  @Param('id') id: string,
  @Body() dto: AssignApartmentDto,
) {
  
  return this.usersService.assignApartment(id, dto.apartmentId ?? null);
}

}
