import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EmployeeSnapshot } from './entities/employee-snapshot.entity';
import { PayrollMonthly } from './entities/payroll-monthly.entity';
import { ObjectChange } from '../audit/entities/object-changes.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([EmployeeSnapshot, PayrollMonthly, ObjectChange]),
  ],
})
export class ReportingModule {}
