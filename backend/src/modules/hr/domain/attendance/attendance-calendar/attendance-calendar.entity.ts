import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('attendance_calendar')
export class AttendanceCalendarEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  companyId!: string;

  @Column({ type: 'date' })
  date!: string;

  @Column()
  type!: 'HOLIDAY' | 'WORKING_DAY';

  @Column({ nullable: true })
  overrideShiftId!: string;
}
