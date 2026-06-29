import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('employee_work_profile')
export class EmployeeWorkProfileEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employeeId!: string;

  @Column()
  defaultShiftId!: string;

  @Column()
  companyId!: string;
}
