import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { RoleService } from '../services/role.service';

@Controller('roles')
export class RoleController {
  constructor(private roleService: RoleService) {}

  @Post()
  create(@Body() dto: { name: string; description?: string }) {
    return this.roleService.create(dto.name, dto.description);
  }

  @Get()
  findAll() {
    return this.roleService.findAll();
  }

  @Post(':roleId/assign-user')
  assignUser(@Param('roleId') roleId: string, @Body('userId') userId: string) {
    return this.roleService.assignRoleToUser(userId, roleId);
  }

  @Post(':roleId/permissions')
  assignPermissions(
    @Param('roleId') roleId: string,
    @Body('permissionIds') permissionIds: string[],
  ) {
    return this.roleService.assignPermissions(roleId, permissionIds);
  }

  @Get(':roleId/permissions')
  getPermissions(@Param('roleId') roleId: string) {
    return this.roleService.getRolePermissions(roleId);
  }
}
