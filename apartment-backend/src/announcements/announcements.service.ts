import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Announcement } from './entities/announcement.entity';
import { Apartment } from '../apartments/entities/apartment.entity';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateAnnouncementDto } from './dto/update-announcement.dto';


@Injectable()
export class AnnouncementsService {
  constructor(
    @InjectRepository(Announcement)
    private readonly announcementRepo: Repository<Announcement>,
    @InjectRepository(Apartment)
    private readonly apartmentRepo: Repository<Apartment>,
  ) {}

  // 1. DUYURU OLUŞTURMA
  async create(createDto: CreateAnnouncementDto) {
    //  Yeni istek: Duyuru HER ZAMAN tüm apartmanlara gönderilecek.
    // Bu yüzden hedef daire listesini request'ten almıyoruz; DB'deki tüm daireleri çekiyoruz.
    const targetApartments = await this.apartmentRepo.find();

    // Sistemde hiç daire yoksa duyuru gönderecek "alıcı" olmadığı için hata döndürüyoruz.
    if (targetApartments.length === 0) {
      throw new NotFoundException('Sistemde kayıtlı daire bulunamadı. Önce apartment ekleyin.');
    }

    // Duyuruyu oluştur ve bulduğumuz daireleri içine koy
    const newAnnouncement = this.announcementRepo.create({
      title: createDto.title,
      content: createDto.content,
      apartments: targetApartments, // Many-to-Many ilişkisi: tüm daireleri alıcı olarak bağla
    });

    return await this.announcementRepo.save(newAnnouncement);
  }

  // 2. LİSTELEME
  async findAll() {
    return await this.announcementRepo.find({
      relations: ['apartments'], // Duyuruyu alan daireleri de göster
    });
  }

  // 3. TEK GETİRME
  async findOne(id: string) {
    const announcement = await this.announcementRepo.findOne({
      where: { id },
      relations: ['apartments'],
    });
    if (!announcement) throw new NotFoundException('Duyuru bulunamadı.');
    return announcement;
  }

  // 4. SİLME
  async remove(id: string) {
    const result = await this.announcementRepo.delete(id);
    if (result.affected === 0) throw new NotFoundException('Silinecek duyuru bulunamadı.');
    return { message: 'Duyuru silindi.' };
  }

  
  async update(id: string, dto: UpdateAnnouncementDto) {
  //  Duyuruyu bul (ilişkilerle birlikte)
  const announcement = await this.announcementRepo.findOne({
    where: { id },
    relations: { apartments: true }, 
  });

  if (!announcement) {
    throw new NotFoundException('Duyuru bulunamadı.');
  }

  //  Title/Content güncelle (gönderildiyse)
  if (dto.title !== undefined) announcement.title = dto.title;
  if (dto.content !== undefined) announcement.content = dto.content;

  //  Yeni istek: Güncellemede de duyuru her zaman tüm dairelere bağlı kalsın.
  // (Eski veride seçili alıcılar varsa, bu update çağrısı onları "tüm daireler" ile değiştirir.)
  const allApts = await this.apartmentRepo.find();
  if (allApts.length === 0) {
    throw new NotFoundException('Sistemde kayıtlı daire bulunamadı. Önce apartment ekleyin.');
  }
  announcement.apartments = allApts;

  return this.announcementRepo.save(announcement);
}


}