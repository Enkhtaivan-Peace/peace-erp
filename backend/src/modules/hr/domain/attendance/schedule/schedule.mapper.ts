import { ScheduleEntity } from './schedule.entity';

export class ScheduleMapper {
  static toDto(entity: ScheduleEntity) {
    return {
      id: entity.id,
      employeeId: entity.employeeId,
      shiftId: entity.shiftId,
      workDate: entity.workDate,
      isDayOff: entity.isDayOff,
      remark: entity.remark,
      status: entity.status,
    };
  }
}
