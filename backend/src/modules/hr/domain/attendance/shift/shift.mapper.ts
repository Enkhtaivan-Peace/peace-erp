import { ShiftEntity } from './shift.entity';
import { ShiftResponseDto } from './dto/shift-response.dto';

export class ShiftMapper {
  static toDto(entity: ShiftEntity): ShiftResponseDto {
    return {
      id: entity.id,
      companyId: entity.companyId,
      code: entity.code,
      name: entity.name,
      startTime: entity.startTime,
      endTime: entity.endTime,
      breakStart: entity.breakStart,
      breakEnd: entity.breakEnd,
      graceLateMinutes: entity.graceLateMinutes,
      graceEarlyLeaveMinutes: entity.graceEarlyLeaveMinutes,
      isNightShift: entity.isNightShift,
      status: entity.status,
    };
  }
}
