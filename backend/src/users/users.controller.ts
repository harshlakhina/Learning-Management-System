import { Controller, Get, Body, Delete, Put, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { currentUser } from '../auth/decorators/current-user.decorator.js';
import type { JwtUser } from '../auth/decorators/current-user.decorator.js';
import { successResponse } from '../common/http/response.utils.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { DeleteAccountDto } from './dto/delete-account.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { InstructorApplicationDto } from './dto/instructor-application.dto.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  async getProfile(@currentUser() currentUser: JwtUser) {
    const profile = await this.usersService.getProfile(currentUser.id);
    return successResponse('profile retrived successfully', profile);
  }

  @Put('profile')
  async updateProfile(
    @currentUser() currentUser: JwtUser,
    @Body() dto: UpdateUserDto,
  ) {
    const profile = await this.usersService.updateProfile(currentUser.id, dto);
    return successResponse('profile updated successfully', profile);
  }

  @Post('change-password')
  async changePassword(
    @currentUser() currentUser: JwtUser,
    @Body() dto: ChangePasswordDto,
  ) {
    await this.usersService.changePassword(currentUser.id, dto);
    return successResponse('Password changed successfully', {});
  }

  @Delete('account')
  async deleteAccount(
    @currentUser() currentUser: JwtUser,
    @Body() dto: DeleteAccountDto,
  ) {
    await this.usersService.deleteAccount(currentUser.id, dto);
    return successResponse('Account Deleted successfully', {});
  }

  @Post('instructor-application')
  async upsertInstructorApplication(
    @currentUser() currentUser: JwtUser,
    @Body() dto: InstructorApplicationDto,
  ) {
    const application = await this.usersService.upsertInstructorApplication(
      currentUser.id,
      dto,
    );
    return successResponse('Instructor Application updated successfully', {
      application,
    });
  }
}
