import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeeEntity } from './domain/employee/entities/employee.entity';
import { AttendanceModule } from './domain/attendance/attendance.module';
import { EmployeeProfileModule } from './domain/employee-profile/employee-profile.module';
import { EmployeeController } from './domain/employee/controllers/employee.controller';
import { EmployeeService } from './domain/employee/services/employee.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([EmployeeEntity]),
    AttendanceModule,
    EmployeeProfileModule,
    AttendanceModule,
  ],
  controllers: [EmployeeController],
  providers: [EmployeeService],
})
export class HrModule {}
