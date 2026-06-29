import { Injectable } from '@nestjs/common';
import { AttendanceQueue } from '../queue/attendance.queue';

@Injectable()
export class DeviceLogAdapter {
  async push(log: any) {
    await AttendanceQueue.add('process-log', {
      employeeId: log.employeeId,
      workDate: log.workDate,
      checkIn: log.checkIn,
      checkOut: log.checkOut,
    });
  }
}
