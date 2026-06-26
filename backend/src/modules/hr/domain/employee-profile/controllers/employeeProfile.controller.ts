import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Query,
} from '@nestjs/common';
import { EmployeeService } from '../services/employee.service';
import { EmployeeFilterDto } from '../dto/employee-filter.dto';

@Controller('hr/employees')
export class EmployeeProfileController {
  constructor(private readonly service: EmployeeService) {}
  @Get()
  async findAll(@Query() filter: EmployeeFilterDto) {
    return this.service.findAll(filter);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Post()
  create(@Body() dto: any) {
    // IAM user context later inject хийнэ
    const iamUserId = dto.userId;
    return this.service.create(dto, iamUserId);
  }
}
