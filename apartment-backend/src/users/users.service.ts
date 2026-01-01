

import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateUserDto } from './dto/update-user.dto'; 
import * as bcrypt from 'bcrypt'; 
import { Apartment } from '../apartments/entities/apartment.entity';
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    
  @InjectRepository(Apartment)
  private readonly apartmentRepository: Repository<Apartment>,
  ) {}

  
  async create(userData: Partial<User>): Promise<User> {
    try {
      const newUser = this.userRepository.create(userData);
      return await this.userRepository.save(newUser);
    } catch (error) {
      
      if (error.code === '23505') { 
        throw new ConflictException('Bu email adresi zaten kullanımda.');
      }
      throw error;
    }
  }

  
  
  async findOneByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ 
      where: { email },
      
      
      select: ['id', 'email', 'password', 'role', 'apartmentId'],
    });
  }

  
  async findOneSafe(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
      select: ['id', 'email', 'role', 'apartmentId'],
    });
    if (!user) throw new NotFoundException('Kullanıcı bulunamadı.');
    return user;
  }

  
  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException('Kullanıcı bulunamadı.');
    return user;
  }

  
  async update(id: string, updateUserDto: UpdateUserDto) {
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const result = await this.userRepository.update(id, updateUserDto);
    
    if (result.affected === 0) {
      throw new NotFoundException(`ID'si ${id} olan kullanıcı bulunamadı.`);
    }
    
    
    return this.findOneSafe(id);
  }



  

async findAllSafe() {
  return this.userRepository.find({
    select: ["id", "email", "role", "apartmentId"], 
    order: { email: "ASC" }, 
  });
}


async remove(id: string) {
  const result = await this.userRepository.delete(id);

  
  if (result.affected === 0) {
    throw new NotFoundException(`ID'si ${id} olan kullanıcı bulunamadı.`);
  }

  return { message: "Kullanıcı başarıyla silindi." };
}

async assignApartment(userId: string, apartmentId: string | null) {
  
  const user = await this.userRepository.findOne({ where: { id: userId } });
  if (!user) {
    throw new NotFoundException(`Kullanıcı bulunamadı: ${userId}`);
  }

  
  if (apartmentId === null) {
    user.apartmentId = null;
    await this.userRepository.save(user);
    return { message: "Kullanıcının apartmentId alanı temizlendi (null)." };
  }

  
  const apartment = await this.apartmentRepository.findOne({
    where: { id: apartmentId },
  });
  if (!apartment) {
    throw new NotFoundException(`Apartment bulunamadı: ${apartmentId}`);
  }

  
  user.apartmentId = apartmentId;
  await this.userRepository.save(user);

  return { message: "ApartmentId başarıyla atandı.", userId, apartmentId };
}


}