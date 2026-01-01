import { IsOptional, IsString } from 'class-validator';

export class UpdateAnnouncementDto {
  // Başlık opsiyonel: gönderilirse güncellenir, gönderilmezse mevcut değer korunur.
  @IsOptional()
  @IsString()
  title?: string;

  // İçerik opsiyonel: gönderilirse güncellenir, gönderilmezse mevcut değer korunur.
  @IsOptional()
  @IsString()
  content?: string;
}
