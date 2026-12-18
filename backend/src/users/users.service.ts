import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { InstructorApplicationEntity } from './entities/instructor-application.entity.js';
import { InstructorApplicationDto } from './dto/instructor-application.dto.js';
import { InstructorApplicationStatus } from './enums/instructor.enums.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import bcrypt from 'bcryptjs';
import { DeleteAccountDto } from './dto/delete-account.dto.js';
import { UserStatus } from './enums/user.enums.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    @InjectRepository(InstructorApplicationEntity)
    private applicationRepository: Repository<InstructorApplicationEntity>,
  ) {}

  async getProfile(userId: string) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: {
        instructorApplication: true,
      },
    });

    if (!user) {
      throw new NotFoundException('user account not found');
    }

    return this.sanitizeUser(user);
  }

  async updateProfile(userId: string, dto: UpdateUserDto) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('user account not found');
    }

    if (dto.name !== undefined) user.name = dto.name;
    if (dto.phone !== undefined) user.phone = dto.phone;
    if (dto.dateOfBirth !== undefined) user.dateOfBirth = dto.dateOfBirth;
    if (dto.profilePictureUrl !== undefined)
      user.profilePictureUrl = dto.profilePictureUrl;

    await this.userRepository.save(user);
    return this.sanitizeUser(user);
  }

  async upsertInstructorApplication(
    userId: string,
    dto: InstructorApplicationDto,
  ) {
    let application = await this.applicationRepository.findOne({
      where: { userId },
    });

    if (application) {
      if (dto.bio !== undefined) application.bio = dto.bio;
      if (dto.expertiseAreas !== undefined)
        application.expertiseAreas = dto.expertiseAreas;
      if (dto.education !== undefined) application.education = dto.education;
      if (dto.experienceYears !== undefined)
        application.experienceYears = dto.experienceYears;

      if (dto.portfolioUrl !== undefined)
        application.portfolioUrl = dto.portfolioUrl;
      if (dto.linkedinUrl !== undefined)
        application.linkedinUrl = dto.linkedinUrl;
      if (dto.githubUrl !== undefined) application.githubUrl = dto.githubUrl;
    } else {
      application = this.applicationRepository.create({
        userId: userId,
        bio: dto.bio,
        expertiseAreas: dto.expertiseAreas,
        education: dto.education,
        experienceYears: dto.experienceYears,

        portfolioUrl: dto.portfolioUrl,
        linkedinUrl: dto.linkedinUrl,
        githubUrl: dto.githubUrl,
        status: InstructorApplicationStatus.PENDING,
      });
    }

    return await this.applicationRepository.save(application);
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('user account not found');
    }

    if (!user.passwordHash) {
      throw new UnauthorizedException('this account use social login');
    }

    const valid = await bcrypt.compare(dto.currentPassword, user.passwordHash);

    if (!valid) {
      throw new UnauthorizedException('Current Passoword is incorrect');
    }

    const newPassHash = await bcrypt.hash(dto.newPassword, 10);

    user.passwordHash = newPassHash;

    await this.userRepository.save(user);
  }

  async deleteAccount(userId: string, dto: DeleteAccountDto) {
    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('user account not found');
    }

    if (!user.passwordHash) {
      throw new UnauthorizedException('this account use social login');
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!valid) {
      throw new UnauthorizedException('Passoword is incorrect');
    }

    user.status = UserStatus.BANNED;
    await this.userRepository.save(user);
  }

  async getApplicationStatus(userId: string) {
    const application = await this.applicationRepository.findOne({
      where: { userId },
    });

    return application ?? null;
  }

  private sanitizeUser(user: UserEntity) {
    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}
