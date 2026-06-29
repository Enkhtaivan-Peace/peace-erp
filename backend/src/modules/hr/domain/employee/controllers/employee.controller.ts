import { Controller, Get, Param, Put, Body, Post } from '@nestjs/common';
import { EmployeeService } from '../services/employee.service';

@Controller('employees')
export class EmployeeController {
  constructor(private readonly service: EmployeeService) {}

  @Post()
  create(@Body() dto: any) {
    return this.service.create(dto);
  }

  @Get('org/:orgUnitId')
  getByOrg(@Param('orgUnitId') orgUnitId: string) {
    return this.service.getByOrgUnit(orgUnitId);
  }

  @Get('org-subtree/:orgUnitId')
  getByOrgSubtree(@Param('orgUnitId') orgUnitId: string) {
    return this.service.getByOrgSubtree(orgUnitId);
  }

  @Put(':id/move-org')
  moveOrg(@Param('id') id: string, @Body() body: any) {
    return this.service.moveEmployeeToOrg(id, body.orgUnitId);
  }
}
