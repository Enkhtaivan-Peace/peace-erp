import { BaseQueryDto } from '../../../../../../common/dto/base-query.dto';
import { ScheduleStatus } from '../schedule-status.enum';

export class ScheduleQueryDto extends BaseQueryDto {
  employeeId?: string;
  shiftId?: string;
  status?: ScheduleStatus;

  fromDate?: string;
  toDate?: string;
}
