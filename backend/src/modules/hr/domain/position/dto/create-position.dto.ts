import { IsString, IsOptional, IsUUID, IsNumber } from 'class-validator';

export class CreatePositionDto {
  @IsString()
  title!: string;

  @IsUUID()
  departmentId!: string;

  @IsOptional()
  @IsNumber()
  level?: number;

  @IsOptional()
  @IsString()
  grade?: string;
}
