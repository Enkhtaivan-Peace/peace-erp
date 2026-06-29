import { Module } from '@nestjs/common';
import { ScheduleQueryRepository } from './schedule-query.repository';
import { ScheduleController } from './schedule.controller';
import { ScheduleRepository } from './schedule.repository';
import { ScheduleService } from './schedule.service';

@Module({
  controllers: [ScheduleController],
  providers: [ScheduleService, ScheduleRepository, ScheduleQueryRepository],
})
export class AttendanceScheduleModule {}
