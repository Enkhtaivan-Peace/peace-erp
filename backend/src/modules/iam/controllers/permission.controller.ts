import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PermissionService } from '../services/permission.service';
import { AssignUserPermissionDto } from '../dto/assignUserPermission.dto';

@Controller('permissions')
export class PermissionController {
  constructor(private permissionService: PermissionService) {}

  @Post()
  create(@Body() dto: { code: string; description?: string }) {
    return this.permissionService.createPermission(dto.code, dto.description);
  }

  @Get()
  findAll() {
    return this.permissionService.findAll();
  }

  @Post('assign-role')
  assignToRole(@Body() dto: { roleId: string; permissionId: string }) {
    return this.permissionService.assignToRole(dto.roleId, dto.permissionId);
  }

  @Post('assign-user')
  assignToUser(@Body() dto: AssignUserPermissionDto) {
    return this.permissionService.assignToUser(
      dto.userId,
      dto.permissionId,
      dto.effect,
    );
  }

  @Get(':userId/check/:permission')
  check(
    @Param('userId') userId: string,
    @Param('permission') permission: string,
  ) {
    return this.permissionService.hasPermission(userId, permission);
  }
}
