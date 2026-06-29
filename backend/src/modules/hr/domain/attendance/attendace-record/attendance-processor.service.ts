import { Injectable } from '@nestjs/common';
import { AttendanceEngineService } from './attendance-engine.service';
import { AttendanceRecordRepository } from './attendance-record.repository';
import { ScheduleResolverService } from '../schedule-resolver.service';

@Injectable()
export class AttendanceProcessorService {
  constructor(
    private readonly resolver: ScheduleResolverService,
    private readonly engine: AttendanceEngineService,
  ) {}

  async process(log: any) {
    const shift = await this.resolver.resolve(log.employeeId, log.workDate);

    if (!shift) {
      return { status: 'NO_WORK_DAY' };
    }

    return this.engine.calculate({
      ...log,
      shift,
    });
  }
}
