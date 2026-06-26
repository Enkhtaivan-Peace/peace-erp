import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PermissionResolver } from '../resolvers/permission.resolver';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private resolver: PermissionResolver,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required = this.reflector.get<string[]>(
      'permissions',
      context.getHandler(),
    );

    if (!required) return true;

    const req = context.switchToHttp().getRequest();
    const userId = req.user?.userId;

    const userPerms = await this.resolver.resolve(userId);

    return required.every((p) => userPerms.includes(p));
  }
}
