

import { Injectable, NotFoundException } from '@nestjs/common'; 
import { InjectRepository } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm'; 

import { Payment } from './entities/payment.entity'; 
import { CreatePaymentDto } from './dto/create-payment.dto'; 
import { UpdatePaymentDto } from './dto/update-payment.dto'; 

@Injectable() 
export class PaymentsService {
  constructor(
    @InjectRepository(Payment) 
    private readonly paymentRepository: Repository<Payment>,
  ) {}

  
  findAll() {
    
    return this.paymentRepository.find({
      relations: ['apartment'],
      
    });
  }

  
  
  findByApartmentId(apartmentId: string) {
    return this.paymentRepository.find({
      where: { apartmentId },
      relations: ["apartment"],
      order: { dueDate: "DESC" },
    });
  }

  
  async findOne(id: string) {
    
    const payment = await this.paymentRepository.findOne({
      where: { id },
      relations: ['apartment'],
    });

    
    if (!payment) throw new NotFoundException('Payment not found');

    return payment; 
  }

  
  
async create(createPaymentDto: CreatePaymentDto) {
  
  const { amount, dueDate, isPaid, apartmentId } = createPaymentDto; 

  
  const dueDateAsDate = dueDate ? new Date(dueDate as any) : undefined; 

  
  const payment = this.paymentRepository.create({
    amount, 
    dueDate: dueDateAsDate, 
    isPaid: Boolean(isPaid), 
    apartment: { id: apartmentId } as any, 
  });

  
  return await this.paymentRepository.save(payment);
}


  
  async update(id: string, updatePaymentDto: UpdatePaymentDto) {
    
    const existing = await this.paymentRepository.findOne({ where: { id } });
    if (!existing) throw new NotFoundException('Payment not found');

    
    const updateData: any = { ...updatePaymentDto };

    
    if (updatePaymentDto.dueDate) {
      updateData.dueDate = new Date(updatePaymentDto.dueDate as any);
    }

    
    if (updatePaymentDto.apartmentId) {
      updateData.apartmentId = updatePaymentDto.apartmentId;
      updateData.apartment = { id: updatePaymentDto.apartmentId } as any;
    }

    
    await this.paymentRepository.update(id, updateData);

    
    return this.findOne(id);
  }

  
  async remove(id: string) {
    
    const existing = await this.paymentRepository.findOne({ where: { id } });
    if (!existing) throw new NotFoundException('Payment not found');

    
    await this.paymentRepository.delete(id);

    return { message: 'Payment deleted' }; 
  }
}
