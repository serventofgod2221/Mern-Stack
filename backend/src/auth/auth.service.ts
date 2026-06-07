import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { ConfigService } from '@nestjs/config';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly userService: UserService,
  ) {}

  async signUp(dto: SignupDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    if (existingUser) {
      throw new ConflictException('Email already in use');
    }
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        phone: dto.phone,
        username: dto.username,
        password: hashedPassword,
        refreshtoken: '',
      },
    });
    return user;
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    const passwordValid = await bcrypt.compare(dto.password, user.password);
    if (!passwordValid) {
      throw new Error('Invalid credentials');
    }

    const tokenData = this.generateJwt(user);
    await this.userService.update(Number(user.id), {
      refreshtoken: tokenData?.refreshToken,
    });

    return tokenData;
  }

  private generateJwt(user: any) {
    try {
      const tokenPayload = {
        userId: user.id,
      };

      const accessToken = this.jwtService.sign(tokenPayload, {
        secret: `${this.configService.getOrThrow('JWT_TOKEN_SECRET')}`,
        expiresIn: `${this.configService.getOrThrow('JWT_ACCESS_EXPIRES_IN')}`,
      });

      const refreshToken = this.jwtService.sign(tokenPayload, {
        expiresIn: `${this.configService.getOrThrow('JWT_REFRESH_EXPIRES_IN')}`,
      });

      return { accessToken: accessToken, refreshToken: refreshToken };
    } catch (error) {}
  }
}
