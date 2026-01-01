
import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { UsersService } from "../users/users.service";
import { LoginDto } from "./dto/login.dto";
import * as bcrypt from "bcrypt";
import { JwtService } from "@nestjs/jwt";
import { Role } from "../common/enums/role.enum";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService
  ) {}

  
  async register(email: string, password: string) {
    if (!email || !password) {
      throw new BadRequestException("email ve password zorunlu");
    }

    
    const existing = await this.usersService.findOneByEmail(email);
    if (existing) {
      throw new BadRequestException("Bu email zaten kayıtlı");
    }

    const hashed = await bcrypt.hash(password, 10);

    
    const user = await this.usersService.create({
      email,
      password: hashed,
      role: Role.TENANT, 
      apartmentId: null, 
    });

    return {
      message: "Kayıt başarılı",
      userId: user.id,
    };
  }

  
  async login(dto: LoginDto) {
    const user = await this.usersService.findOneByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException("Email veya şifre hatalı");
    }

    const ok = await bcrypt.compare(dto.password, user.password);
    if (!ok) {
      throw new UnauthorizedException("Email veya şifre hatalı");
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      apartmentId: user.apartmentId ?? null,
    };

    const token = await this.jwtService.signAsync(payload);

    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        apartmentId: user.apartmentId ?? null,
      },
    };
  }
}
