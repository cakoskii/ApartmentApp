
import { IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsUUID } from 'class-validator';

export class CreatePaymentDto {
  @IsNumber()
  @IsNotEmpty()
  amount: number; 

  @IsDateString() 
  @IsNotEmpty()
  dueDate: Date; 

  @IsBoolean()
  @IsOptional()
  isPaid?: boolean; 

  @IsUUID()
  @IsNotEmpty()
  apartmentId: string; 
}