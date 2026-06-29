import { IsString, IsBoolean, IsDateString } from 'class-validator';

export class CreateScheduleDto {
  @IsString()
  employeeId!: string;

  @IsString()
  shiftId!: string;

  @IsDateString()
  workDate!: string;

  @IsBoolean()
  isDayOff!: boolean;

  @IsString()
  remark?: string;
}
