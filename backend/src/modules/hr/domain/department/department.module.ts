import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DepartmentEntity } from './entities/department.entity';
import { DepartmentRepository } from './repositories/department.repository';
import { DepartmentQueryRepository } from './repositories/department-query.repository';
import { DepartmentService } from './services/department.service';

@Module({
  imports: [TypeOrmModule.forFeature([DepartmentEntity])],
  providers: [
    DepartmentRepository,
    DepartmentQueryRepository,
    DepartmentService,
  ],
  exports: [DepartmentService],
})
export class DepartmentModule {}
