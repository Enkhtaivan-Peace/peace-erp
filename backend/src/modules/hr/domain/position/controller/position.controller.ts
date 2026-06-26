import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { PositionService } from '../services/position.service';
import { CreatePositionDto } from '../dto/create-position.dto';
import { UpdatePositionDto } from '../dto/update-position.dto';
import { BaseQueryDto } from '../../../../../common/dto/base-query.dto';

@Controller('hr/positions')
export class PositionController {
  constructor(private readonly service: PositionService) {}

  /**
   * Create position
   */
  @Post()
  create(@Body() dto: CreatePositionDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(@Query() query: BaseQueryDto) {
    return this.service.findAll(query);
  }

  /**
   * Get position by ID
   */
  @Get(':id')
  findById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  /**
   * Get positions by department
   */
  @Get('by-department/:departmentId')
  findByDepartment(@Param('departmentId') departmentId: string) {
    return this.service.findByDepartment(departmentId);
  }

  /**
   * Get hierarchy (sorted by level)
   */
  @Get('hierarchy')
  getHierarchy() {
    return this.service.getHierarchy();
  }

  /**
   * Update position
   */
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePositionDto) {
    return this.service.update(id, dto);
  }

  /**
   * Delete position
   */
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
