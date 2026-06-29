import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShiftEntity } from './shift/shift.entity';
import { ShiftController } from './shift/shift.controller';
import { ShiftService } from './shift/shift.service';
import { ShiftRepository } from './shift/shift.repository';
import { ShiftQueryRepository } from './shift/shift-query.repository';
import { AttendanceRecordEntity } from './attendace-record/attendance-record.entity';
import { AttendanceCalendarEntity } from './attendance-calendar/attendance-calendar.entity';
import { EmployeeWorkProfileEntity } from './employee-profile/employee-work-profile.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ShiftEntity,
      AttendanceRecordEntity,
      AttendanceCalendarEntity,
      EmployeeWorkProfileEntity,
    ]),
  ],
  controllers: [ShiftController],
  providers: [ShiftService, ShiftRepository, ShiftQueryRepository],
})
export class AttendanceModule {}
