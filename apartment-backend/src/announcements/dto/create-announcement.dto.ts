import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAnnouncementDto {
  // Duyuru başlığı (boş olamaz)
  @IsNotEmpty()
  @IsString()
  title: string;

  // Duyuru içeriği (boş olamaz)
  @IsNotEmpty()
  @IsString()
  content: string;
}
