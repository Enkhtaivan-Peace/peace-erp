import { Injectable } from '@nestjs/common';
import { PermissionService } from '../services/permission.service';

@Injectable()
export class PermissionResolver {
  constructor(private permissionService: PermissionService) {}

  async resolve(userId: string) {
    return this.permissionService.getUserPermissions(userId);
  }

  async check(userId: string, permission: string) {
    const perms = await this.resolve(userId);
    return perms.includes(permission);
  }
}
