import { Injectable } from '@nestjs/common';

@Injectable()
export class ScheduleResolverService {
  async resolve(employeeId: string, workDate: string) {
    // MOCK (later DB join schedule module)
    return {
      shiftId: 'SHIFT-001',
      startTime: '08:30',
      endTime: '17:30',
      breakStart: '12:00',
      breakEnd: '13:00',
      graceLateMinutes: 15,
      graceEarlyLeaveMinutes: 10,
    };
  }
}
