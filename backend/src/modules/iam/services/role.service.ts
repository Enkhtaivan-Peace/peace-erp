import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, FindOptionsRelations } from 'typeorm';

import { Role } from '../entities/role.entity';
import { RolePermission } from '../entities/role-permission.entity';
import { UserRole } from '../entities/user-role.entity';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private roleRepo: Repository<Role>,

    @InjectRepository(UserRole)
    private userRoleRepo: Repository<UserRole>,

    @InjectRepository(RolePermission)
    private rolePermissionRepo: Repository<RolePermission>,
  ) {}

  // =========================
  // 📦 CREATE ROLE
  // =========================
  async create(name: string, description?: string) {
    const exists = await this.roleRepo.findOne({
      where: { name },
    });

    if (exists) {
      throw new Error(`Role already exists: ${name}`);
    }

    const role = this.roleRepo.create({
      name,
      description,
    });

    return this.roleRepo.save(role);
  }

  // =========================
  // 🔍 FIND ALL ROLES
  // =========================
  async findAll() {
    return this.roleRepo.find({
      order: { name: 'ASC' },
    });
  }

  // =========================
  // 🔎 FIND BY ID
  // =========================
  async findById(roleId: string) {
    const role = await this.roleRepo.findOne({
      where: { id: roleId },
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return role;
  }

  // =========================
  // 👤 ASSIGN ROLE TO USER
  // =========================
  async assignRoleToUser(userId: string, roleId: string) {
    return this.userRoleRepo.save({
      user: { id: userId } as any,
      role: { id: roleId } as any,
    });
  }

  // =========================
  // ❌ REMOVE ROLE FROM USER
  // =========================
  async removeRoleFromUser(userId: string, roleId: string) {
    return this.userRoleRepo.delete({
      user: { id: userId } as any,
      role: { id: roleId } as any,
    });
  }

  // =========================
  // 🔗 ASSIGN PERMISSION TO ROLE
  // =========================
  async assignPermission(roleId: string, permissionId: string) {
    return this.rolePermissionRepo.save({
      role: { id: roleId } as any,
      permission: { id: permissionId } as any,
    });
  }

  // =========================
  // 🔥 BULK ASSIGN PERMISSIONS
  // =========================
  async assignPermissions(roleId: string, permissionIds: string[]) {
    const records = permissionIds.map((pid) => ({
      role: { id: roleId } as any,
      permission: { id: pid } as any,
    }));

    return this.rolePermissionRepo.save(records);
  }

  // =========================
  // 📦 GET ROLE PERMISSIONS
  // =========================
  async getRolePermissions(roleId: string) {
    const rolePermissions = await this.rolePermissionRepo.find({
      where: {
        role: { id: roleId } as any,
      },
      relations: ['permission'] as FindOptionsRelations<RolePermission>,
    });

    return rolePermissions.map((rp) => rp.permission.code);
  }

  // =========================
  // 🧠 ROLE HAS PERMISSION
  // =========================
  async hasPermission(roleId: string, permissionCode: string) {
    const permissions = await this.getRolePermissions(roleId);
    return permissions.includes(permissionCode);
  }

  // =========================
  // 🔁 ROLE HIERARCHY SUPPORT (BASIC)
  // =========================
  async getRoleHierarchy(roleId: string, visited = new Set<string>()) {
    if (visited.has(roleId)) return [];
    visited.add(roleId);

    const role = await this.roleRepo.findOne({
      where: { id: roleId },
      relations: ['users'] as FindOptionsRelations<Role>,
    });

    if (!role) return [];

    // placeholder for future role_hierarchy table expansion
    return [roleId];
  }

  // =========================
  // 🧹 DELETE ROLE
  // =========================
  async delete(roleId: string) {
    return this.roleRepo.delete(roleId);
  }
}
