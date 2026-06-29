import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('attendance_schedule')
export class ScheduleEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employeeId!: string;

  @Column()
  shiftId!: string;

  @Column({ type: 'date' })
  workDate!: string;

  @Column({ default: false })
  isDayOff!: boolean;

  @Column({ nullable: true })
  overrideShiftId!: string; // holiday override support

  @Column({ nullable: true })
  departmentId!: string;

  @Column()
  companyId!: string;
}
