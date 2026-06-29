import { Injectable } from '@nestjs/common';
import { TimeUtil } from './utils/time.utils';

@Injectable()
export class AttendanceEngineService {
  calculate(input: any) {
    const shiftStart = TimeUtil.toMinutes(input.shift.startTime);
    const shiftEnd = TimeUtil.toMinutes(input.shift.endTime);

    const checkIn = input.checkIn ? TimeUtil.toMinutes(input.checkIn) : null;

    const checkOut = input.checkOut ? TimeUtil.toMinutes(input.checkOut) : null;

    // LATE
    let lateMinutes = 0;
    if (checkIn && checkIn > shiftStart) {
      lateMinutes = checkIn - shiftStart;

      if (lateMinutes <= input.shift.graceLateMinutes) {
        lateMinutes = 0;
      }
    }

    // EARLY LEAVE
    let earlyLeaveMinutes = 0;
    if (checkOut && checkOut < shiftEnd) {
      earlyLeaveMinutes = shiftEnd - checkOut;

      if (earlyLeaveMinutes <= input.shift.graceEarlyLeaveMinutes) {
        earlyLeaveMinutes = 0;
      }
    }

    // WORKED MINUTES
    let workedMinutes = 0;
    if (checkIn && checkOut) {
      workedMinutes = checkOut - checkIn;

      if (input.shift.breakStart && input.shift.breakEnd) {
        const breakMinutes =
          TimeUtil.toMinutes(input.shift.breakEnd) -
          TimeUtil.toMinutes(input.shift.breakStart);

        workedMinutes -= breakMinutes;
      }
    }

    // OVERTIME
    let overtimeMinutes = 0;
    if (checkOut && checkOut > shiftEnd) {
      overtimeMinutes = checkOut - shiftEnd;
    }

    // STATUS
    let status = 'ABSENT';

    if (checkIn && checkOut) {
      status = lateMinutes > 0 ? 'LATE' : 'PRESENT';
    }

    return {
      employeeId: input.employeeId,
      workDate: input.workDate,
      shiftId: input.shift.id,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      workedMinutes,
      lateMinutes,
      earlyLeaveMinutes,
      overtimeMinutes,
      status,
    };
  }
}
