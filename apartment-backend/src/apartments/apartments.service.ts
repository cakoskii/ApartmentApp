import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm'; 
import { Apartment } from './entities/apartment.entity'; 
import { CreateApartmentDto } from './dto/create-apartment.dto'; 
import { UpdateApartmentDto } from './dto/update-apartment.dto';

@Injectable()
export class ApartmentsService {
  
  constructor(
    @InjectRepository(Apartment)
    private readonly apartmentRepository: Repository<Apartment>,
  ) {}

  
  async create(createApartmentDto: CreateApartmentDto) {
    
    
    const newApartment = this.apartmentRepository.create({
      ...createApartmentDto, 
      landlord: { id: createApartmentDto.landlordId }, 
      
    });

    
    return await this.apartmentRepository.save(newApartment);
  }

  
  async findAll() {
    
    return await this.apartmentRepository.find({
      relations: ['landlord'], 
      
    });
  }

  
  async findOne(id: string) {
    
    const apartment = await this.apartmentRepository.findOne({
      where: { id },
      relations: ['landlord'], 
    });

    
    if (!apartment) {
      throw new NotFoundException(`ID'si ${id} olan daire bulunamadı.`);
    }
    return apartment;
  }

  
  async update(id: string, updateApartmentDto: UpdateApartmentDto) {
    
    
    const updateData: any = { ...updateApartmentDto };
    
    if (updateApartmentDto.landlordId) {
      updateData.landlord = { id: updateApartmentDto.landlordId };
      delete updateData.landlordId; 
    }

    const result = await this.apartmentRepository.update(id, updateData);

    
    if (result.affected === 0) {
      throw new NotFoundException(`Güncellenecek daire (ID: ${id}) bulunamadı.`);
    }

    
    return this.findOne(id);
  }

  
  async remove(id: string) {
    const result = await this.apartmentRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Silinecek daire (ID: ${id}) bulunamadı.`);
    }
    return { message: 'Daire başarıyla silindi.' };
  }
}