import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { SignUpDto } from './dto/sign-up.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../users/entities/user.entity.js';
import { Repository } from 'typeorm';
import { InstructorApplicationEntity } from '../users/entities/instructor-application.entity.js';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { UserRole, UserStatus } from '../users/enums/user.enums.js';
import { LoginDto } from './dto/login.dto.js';

export interface GoogleProfile {
  id: string;
  displayName?: string;
  emails?: Array<{ value: string }>;
  photos?: Array<{ value: string }>;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    @InjectRepository(InstructorApplicationEntity)
    private instructorApplicationRepository: Repository<InstructorApplicationEntity>,
    private jwtService: JwtService,
  ) {}

  async signUp(dto: SignUpDto) {
    //step-1
    const existingUser = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('A user with this email already exists');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = this.userRepository.create({
      name: dto.name,
      email: dto.email,
      passwordHash,
      role: dto.role || UserRole.STUDENT,
      status: UserStatus.ACTIVE,
      emailVerified: false,
    });

    const savedUser = await this.userRepository.save(user);
    const token = await this.generateToken(savedUser);
    return {
      user: this.sanitizeUser(savedUser),
      token,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (!user) {
      throw new NotFoundException('user not found please register');
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException(
        'your account is not active. please contact support',
      );
    }

    if (!user.passwordHash) {
      throw new UnauthorizedException('this account required social login');
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('email or password is incorrect');
    }

    user.lastLogin = new Date();

    const savedUser = await this.userRepository.save(user);
    const token = await this.generateToken(savedUser);
    return {
      user: this.sanitizeUser(savedUser),
      token,
    };
  }

  async getCurrentUser(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('user account not found ');
    }

    return this.sanitizeUser(user);
  }

  async refreshToken(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user || user.status != UserStatus.ACTIVE) {
      throw new NotFoundException('user not found or inactive');
    }

    return {
      user: this.sanitizeUser(user),
      token: await this.generateToken(user),
    };
  }

  async findOrCreateFromGoogle(
    profile: GoogleProfile,
    roleFromState?: 'student' | 'instructor',
  ) {
    const email = profile.emails?.[0]?.value;
    if (!email) {
      throw new BadRequestException('Google Profile missing email');
    }

    let user = await this.userRepository.findOne({
      where: { email: email },
      relations: {
        instructorApplication: true,
      },
    });

    const name = profile.displayName || email.split('@')[0];
    const picture = profile.photos?.[0].value ?? null;

    if (!user) {
      let role =
        roleFromState === 'instructor' ? UserRole.INSTRUCTOR : UserRole.STUDENT;

      user = this.userRepository.create({
        name,
        email,
        role,
        status: UserStatus.ACTIVE,
        emailVerified: true,
        profilePictureUrl: picture,
        googleId: profile.id,
      });

      user = await this.userRepository.save(user);
    } else {
      user.googleId = profile.id;
      user.emailVerified = true;
      user.profilePictureUrl = picture ?? user.profilePictureUrl;
      user.lastLogin = new Date();

      user = await this.userRepository.save(user);
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException(
        'your account is not active. please contact support',
      );
    }

    return user;
  }

  private async generateToken(user: UserEntity) {
    return this.jwtService.signAsync({
      id: user.id,
      email: user.email,
      role: user.role,
      status: user.status,
    });
  }

  private sanitizeUser(user: UserEntity) {
    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
