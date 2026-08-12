import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthContextService } from './auth-context.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authContext: AuthContextService,
    private readonly reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const userId = Number(request.headers['x-user-id']);
    const role = String(request.headers['x-role'] ?? '');

    if (!Number.isInteger(userId) || userId <= 0) {
      throw new UnauthorizedException('Missing or invalid x-user-id');
    }

    const requiredRoles =
      this.reflector.get<string[]>('roles', context.getHandler()) ?? [];

    if (requiredRoles.length > 0 && !requiredRoles.includes(role)) {
      throw new UnauthorizedException('Insufficient role');
    }

    this.authContext.setUser(userId);
    request.userId = userId;
    return true;
  }
}
