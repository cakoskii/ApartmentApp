
import { IsOptional, IsUUID } from "class-validator";

export class AssignApartmentDto {
  
  @IsOptional()
  @IsUUID()
  apartmentId?: string;
}
