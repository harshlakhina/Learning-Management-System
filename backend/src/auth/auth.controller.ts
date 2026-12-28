import {
  Controller,
  Get,
  Post,
  Body,
  HttpStatus,
  HttpCode,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SignUpDto } from './dto/sign-up.dto.js';
import { successResponse } from '../common/http/response.utils.js';
import { LoginDto } from './dto/login.dto.js';
import type { Request, Response } from 'express';
import { UserEntity } from '../users/entities/user.entity.js';
import { GoogleAuthGuard } from './guards/google-auth.guard.js';
import { ActiveUserGuard } from './guards/active-user.guard.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signUp(@Body() dto: SignUpDto) {
    const data = await this.authService.signUp(dto);
    return successResponse('User Registered successfully', data);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto) {
    const data = await this.authService.login(dto);
    return successResponse('Login successfully', data);
  }

  @Get('google')
  @UseGuards(GoogleAuthGuard)
  googleAuth() {
    return 'Google login Started';
  }

  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  async googleCallback(
    @Req() req: Request & { user: UserEntity },
    @Res() res: Response,
  ) {
    const frontendUrl = process.env.FRONTEND_URL || '';

    if (!req.user) {
      return res.redirect(
        `${frontendUrl}/auth/error?message=${encodeURIComponent('Google authentication failed')}`,
      );
    }

    const { token } = await this.authService.refreshToken(req.user.id);

    const user = req.user;

    const userPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      profilePictureUrl: user.profilePictureUrl,
      phone: user.phone,
      dateOfBirth: user.dateOfBirth,
      googleId: user.googleId,
      emailVerified: user.emailVerified,
      lastLogin: user.lastLogin,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    const redirectUrl = `${frontendUrl}/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify(userPayload))}`;

    return res.redirect(redirectUrl);
  }

  @Get('me')
  @UseGuards(ActiveUserGuard)
  async me(@Req() req: Request & { user: UserEntity }) {
    const user = await this.authService.getCurrentUser(req.user.id);
    return successResponse('User profile retrived successfully', user);
  }

  @Post('refresh')
  @UseGuards(ActiveUserGuard)
  async refresh(@Req() req: Request & { user: UserEntity }) {
    const user = await this.authService.refreshToken(req.user.id);
    return successResponse('Token Refreshed successfully', user);
  }

  @Post('logout')
  async logout() {
    return successResponse('logout successfully', {
      notes: 'please remove the token from client storage',
    });
  }
}
