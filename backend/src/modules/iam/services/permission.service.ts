import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, FindOptionsRelations } from 'typeorm';

import { Permission } from '../entities/permission.entity';
import { RolePermission } from '../entities/role-permission.entity';
import {
  PermissionEffect,
  UserPermission,
} from '../entities/user-permission.entity';
import { UserRole } from '../entities/user-role.entity';
import { User } from '../entities/user.entity';

@Injectable()
export class PermissionService {
  constructor(
    @InjectRepository(Permission)
    private permissionRepo: Repository<Permission>,

    @InjectRepository(RolePermission)
    private rolePermissionRepo: Repository<RolePermission>,

    @InjectRepository(UserPermission)
    private userPermissionRepo: Repository<UserPermission>,

    @InjectRepository(UserRole)
    private userRoleRepo: Repository<UserRole>,
  ) {}

  // ==============================
  // 🔍 GET USER PERMISSIONS (FULL RESOLUTION)
  // ==============================
  async getUserPermissions(userId: string): Promise<string[]> {
    const roleLinks = await this.userRoleRepo.find({
      where: { user: { id: userId } },
      relations: ['role'] as FindOptionsRelations<UserRole>,
    });

    const roleIds = roleLinks.map((r) => r.role.id);

    const rolePermissions = await this.rolePermissionRepo.find({
      where: {
        role: { id: In(roleIds) },
      },
      relations: ['permission'] as FindOptionsRelations<RolePermission>,
    });

    const directPermissions = await this.userPermissionRepo.find({
      where: {
        user: { id: userId },
      },
      relations: ['permission'] as FindOptionsRelations<UserPermission>,
    });

    const rolePermCodes = rolePermissions.map((rp) => rp.permission.code);

    const userPerms = directPermissions.map((up) => up.permission.code);

    return [...new Set([...rolePermCodes, ...userPerms])];
  }

  // ==============================
  // ✅ CHECK SINGLE PERMISSION
  // ==============================
  async hasPermission(
    userId: string,
    permissionCode: string,
  ): Promise<boolean> {
    const permissions = await this.getUserPermissions(userId);
    return permissions.includes(permissionCode);
  }

  // ==============================
  // 🧠 BULK CHECK (FOR GUARDS / POLICY ENGINE)
  // ==============================
  async hasAllPermissions(
    userId: string,
    permissionCodes: string[],
  ): Promise<boolean> {
    const permissions = await this.getUserPermissions(userId);

    return permissionCodes.every((p) => permissions.includes(p));
  }

  // ==============================
  // 🚫 DENY OVERRIDE CHECK (user_permission.effect)
  // ==============================
  async hasExplicitDeny(
    userId: string,
    permissionCode: string,
  ): Promise<boolean> {
    const result = await this.userPermissionRepo
      .createQueryBuilder('up')
      .leftJoinAndSelect('up.permission', 'permission')
      .where('up.userId = :userId', { userId })
      .andWhere('permission.code = :code', {
        code: permissionCode,
      })
      .andWhere('up.effect = :effect', { effect: 'DENY' })
      .getOne();

    return !!result;
  }

  // ==============================
  // 🧩 CREATE PERMISSION
  // ==============================
  async createPermission(
    code: string,
    description?: string,
  ): Promise<Permission> {
    const permission = this.permissionRepo.create({
      code,
      description,
    });

    return this.permissionRepo.save(permission);
  }

  // ==============================
  // 📦 LIST ALL PERMISSIONS
  // ==============================
  async findAll(): Promise<Permission[]> {
    return this.permissionRepo.find({
      order: { code: 'ASC' },
    });
  }

  // ==============================
  // 🔗 ASSIGN PERMISSION TO ROLE
  // ==============================
  async assignToRole(roleId: string, permissionId: string) {
    return this.rolePermissionRepo.save({
      role: { id: roleId } as any,
      permission: { id: permissionId } as any,
    });
  }

  // ==============================
  // 👤 ASSIGN DIRECT USER PERMISSION
  // ==============================
  async assignToUser(
    userId: string,
    permissionId: string,
    effect: PermissionEffect = PermissionEffect.ALLOW,
  ) {
    return this.userPermissionRepo.save({
      user: { id: userId } as User,
      permission: { id: permissionId } as Permission,
      effect,
    });
  }
}
