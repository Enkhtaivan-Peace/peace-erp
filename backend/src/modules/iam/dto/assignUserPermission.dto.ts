import { IsEnum } from 'class-validator';
import { PermissionEffect } from '../entities/user-permission.entity';

export class AssignUserPermissionDto {
  userId: string;

  permissionId: string;

  @IsEnum(PermissionEffect)
  effect?: PermissionEffect;
}
