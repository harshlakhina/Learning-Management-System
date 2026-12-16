import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { ROLES_KEY } from '../decorators/role.decorator.js';
import { UserStatus } from '../../users/enums/user.enums.js';

@Injectable()
export class ActiveUserGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();
    const status = request.user.status;

    if (status && status !== UserStatus.ACTIVE) {
      throw new ForbiddenException(
        'Your account has been suspended.please contact support',
      );
    }

    return true;
  }
}
