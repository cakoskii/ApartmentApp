

import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm"; 
import { Apartment } from "../../apartments/entities/apartment.entity"; 

@Entity() 
export class Payment {
  @PrimaryGeneratedColumn("uuid") 
  id: string;

  @Column("float") 
  amount: number;

  @Column({ type: "date" }) 
  dueDate: Date;

  @Column({ default: false }) 
  isPaid: boolean;

  
  
  
  @Column({ type: "uuid" })
  apartmentId: string;

  @ManyToOne(() => Apartment, (apartment) => apartment.payments, {
    onDelete: "CASCADE",
  })
  
  
  @JoinColumn({ name: "apartmentId" })
  apartment: Apartment;
}
