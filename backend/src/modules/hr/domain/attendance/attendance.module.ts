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
import { ScheduleEntity } from './schedule/schedule.entity';
import { AttendanceController } from './attendace-record/attendance.controller';
import { ScheduleController } from './schedule/schedule.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ShiftEntity,
      ScheduleEntity,
      AttendanceRecordEntity,
      AttendanceCalendarEntity,
      EmployeeWorkProfileEntity,
    ]),
  ],
  controllers: [ShiftController, AttendanceController, ScheduleController],
  providers: [ShiftService, ShiftRepository, ShiftQueryRepository],
})
export class AttendanceModule {}
