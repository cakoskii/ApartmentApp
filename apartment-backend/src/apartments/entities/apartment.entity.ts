import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Payment } from '../../payments/entities/payment.entity';
import { OneToMany } from 'typeorm'; 

@Entity('apartments')
export class Apartment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  apartmentNo: string;

  @Column()
  block: string;

  @Column()
  floor: number;

  
  
  @ManyToOne(() => User, (user) => user.apartment, { onDelete: "SET NULL" })
  landlord: User;

  @Column({ nullable: true })
  landlordId: string;

  // Bir dairenin bir sürü ödemesi (aidat/fatura) olabilir.
  @OneToMany(() => Payment, (payment) => payment.apartment)
  payments: Payment[];

  
@OneToMany(() => User, (user) => user.apartment)
users: User[];

}