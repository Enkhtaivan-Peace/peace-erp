import {
  IsString,
  IsOptional,
  IsBoolean,
  IsEnum,
  IsInt,
  Min,
  MaxLength,
} from 'class-validator';
import { ShiftStatus } from '../shift-status.enum';

export class CreateShiftDto {
  @IsString()
  companyId!: string;

  @IsString()
  @MaxLength(30)
  code!: string;

  @IsString()
  @MaxLength(200)
  name!: string;

  @IsString()
  startTime!: string;

  @IsString()
  endTime!: string;

  @IsOptional()
  @IsString()
  breakStart?: string;

  @IsOptional()
  @IsString()
  breakEnd?: string;

  @IsInt()
  @Min(0)
  graceLateMinutes!: number;

  @IsInt()
  @Min(0)
  graceEarlyLeaveMinutes!: number;

  @IsBoolean()
  isNightShift!: boolean;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(ShiftStatus)
  status?: ShiftStatus;
}
