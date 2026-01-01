import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Apartment } from '../../apartments/entities/apartment.entity'; 

@Entity('announcements')
export class Announcement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  content: string;

  
  @ManyToMany(() => Apartment, { cascade: true }) 
  @JoinTable({
    name: 'announcement_recipients', 
    joinColumn: { name: 'announcement_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'apartment_id', referencedColumnName: 'id' },
  })
  apartments: Apartment[];

  @CreateDateColumn()
  createdAt: Date;
}