import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class ScheduleResolverService {
  constructor(private readonly dataSource: DataSource) {}

  async resolve(employeeId: string, workDate: string) {
    // 1. HOLIDAY / CALENDAR OVERRIDE
    const calendar = await this.dataSource.query(
      `
      SELECT * FROM attendance_calendar
      WHERE date = $1
      LIMIT 1
    `,
      [workDate],
    );

    if (calendar.length && calendar[0].type === 'HOLIDAY') {
      if (calendar[0].overrideShiftId) {
        return this.getShift(calendar[0].overrideShiftId);
      }
      return null;
    }

    // 2. EMPLOYEE SCHEDULE (PRIMARY)
    const schedule = await this.dataSource.query(
      `
      SELECT * FROM attendance_schedule
      WHERE employee_id = $1 AND work_date = $2
    `,
      [employeeId, workDate],
    );

    if (schedule.length) {
      if (schedule[0].is_day_off) return null;
      return this.getShift(schedule[0].shift_id);
    }

    // 3. DEFAULT SHIFT FALLBACK
    const profile = await this.dataSource.query(
      `
      SELECT * FROM employee_work_profile
      WHERE employee_id = $1
    `,
      [employeeId],
    );

    if (profile.length) {
      return this.getShift(profile[0].default_shift_id);
    }

    return null;
  }

  private async getShift(shiftId: string) {
    const result = await this.dataSource.query(
      `
      SELECT * FROM attendance_shift WHERE id = $1
    `,
      [shiftId],
    );

    return result[0];
  }
}
