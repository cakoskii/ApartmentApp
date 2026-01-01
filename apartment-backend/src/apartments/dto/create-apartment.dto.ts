import { IsNotEmpty, IsNumber, IsString, IsUUID } from 'class-validator';

export class CreateApartmentDto {
 
  @IsNotEmpty({ message: 'Daire numarası boş bırakılamaz.' })
  @IsString()
  apartmentNo: string;

  
  @IsNotEmpty({ message: 'Blok bilgisi gereklidir.' })
  @IsString()
  block: string;

  
  @IsNumber({}, { message: 'Kat bilgisi sayı olmalıdır.' })
  floor: number;

  
  @IsUUID(4, { message: 'Geçerli bir Kullanıcı ID giriniz.' })
  @IsNotEmpty()
  landlordId: string;
}