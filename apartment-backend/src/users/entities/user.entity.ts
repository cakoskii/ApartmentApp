
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { Role } from "../../common/enums/role.enum";
import { Apartment } from "../../apartments/entities/apartment.entity";
import { ManyToOne } from "typeorm";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  
  @Column({ unique: true })
  email: string;

  
  @Column()
  password: string;

  
  @Column({ type: "enum", enum: Role, default: Role.TENANT })
  role: Role;

  
  
  @Column({ type: "uuid", nullable: true })
  apartmentId: string | null;
  
@ManyToOne(() => Apartment, (apartment) => apartment.users, {
  nullable: true,
  onDelete: "SET NULL",
})
apartment: Apartment;

}
