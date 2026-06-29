import { ShiftStatus } from '../shift-status.enum';

export class ShiftResponseDto {
  id!: string;
  companyId!: string;
  code!: string;
  name!: string;

  startTime!: string;
  endTime!: string;

  breakStart?: string;
  breakEnd?: string;

  graceLateMinutes!: number;
  graceEarlyLeaveMinutes!: number;

  isNightShift!: boolean;

  status!: ShiftStatus;
}
