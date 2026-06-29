import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity('attendance_record')
export class AttendanceRecordEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employeeId!: string;

  @Column()
  workDate!: string;

  @Column()
  shiftId!: string;

  @Column({ type: 'timestamp', nullable: true })
  checkIn!: Date;

  @Column({ type: 'timestamp', nullable: true })
  checkOut!: Date;

  @Column({ default: 0 })
  workedMinutes!: number;

  @Column({ default: 0 })
  lateMinutes!: number;

  @Column({ default: 0 })
  earlyLeaveMinutes!: number;

  @Column({ default: 0 })
  overtimeMinutes!: number;

  @Column()
  status!: string;

  @Column({ default: 'SYSTEM' })
  source!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
