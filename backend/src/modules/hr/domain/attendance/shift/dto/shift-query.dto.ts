import { BaseQueryDto } from '../../../../../../common/dto/base-query.dto';
import { ShiftStatus } from '../shift-status.enum';

export class ShiftQueryDto extends BaseQueryDto {
  companyId?: string;
  status?: ShiftStatus;
}
