

import {
  Controller, 
  Get,        
  Post,       
  Body,       
  Patch,      
  Param,      
  Delete,     
  UseGuards,  
  Req,
} from '@nestjs/common';
import type { Request } from 'express';

import { PaymentsService } from './payments.service'; 
import { CreatePaymentDto } from './dto/create-payment.dto'; 
import { UpdatePaymentDto } from './dto/update-payment.dto'; 

import { JwtAuthGuard } from '../auth/jwt-auth.guard'; 
import { RolesGuard } from '../auth/roles.guard'; 
import { Roles } from '../auth/roles.decorator'; 
import { Role } from '../common/enums/role.enum'; 

@Controller('payments') 
@UseGuards(JwtAuthGuard, RolesGuard) 
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post() 
  @Roles(Role.ADMIN) 
  create(@Body() createPaymentDto: CreatePaymentDto) {
    return this.paymentsService.create(createPaymentDto);
  }

  @Get() 
  
  findAll() {
    return this.paymentsService.findAll();
  }

  
  
  @Get('my')
  findMine(@Req() req: Request) {
    
    const user: any = (req as any).user;
    const apartmentId = user?.apartmentId;

    
    if (!apartmentId) {
      return [];
    }

    return this.paymentsService.findByApartmentId(apartmentId);
  }

  @Get(':id') 
  findOne(@Param('id') id: string) {
    return this.paymentsService.findOne(id);
  }

  @Patch(':id') 
  @Roles(Role.ADMIN) 
  update(@Param('id') id: string, @Body() updatePaymentDto: UpdatePaymentDto) {
    return this.paymentsService.update(id, updatePaymentDto);
  }

  @Delete(':id') 
  @Roles(Role.ADMIN) 
  remove(@Param('id') id: string) {
    return this.paymentsService.remove(id);
  }
}
