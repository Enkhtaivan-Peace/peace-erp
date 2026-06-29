import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  VersionColumn,
  Index,
} from 'typeorm';

import { ShiftStatus } from './shift-status.enum';

@Entity('attendance_shift')
@Index(['companyId', 'code'], { unique: true })
@Index(['companyId', 'name'], { unique: true })
export class ShiftEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  companyId!: string;

  @Column({ length: 30 })
  code!: string;

  @Column({ length: 200 })
  name!: string;

  @Column({ type: 'time' })
  startTime!: string;

  @Column({ type: 'time' })
  endTime!: string;

  @Column({ type: 'time', nullable: true })
  breakStart!: string;

  @Column({ type: 'time', nullable: true })
  breakEnd!: string;

  @Column({ default: 0 })
  graceLateMinutes!: number;

  @Column({ default: 0 })
  graceEarlyLeaveMinutes!: number;

  @Column({ default: false })
  isNightShift!: boolean;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ type: 'enum', enum: ShiftStatus, default: ShiftStatus.ACTIVE })
  status!: ShiftStatus;

  @Column({ nullable: true })
  createdBy!: string;

  @Column({ nullable: true })
  updatedBy!: string;

  @Column({ nullable: true })
  deletedBy!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @DeleteDateColumn()
  deletedAt!: Date;

  @VersionColumn()
  version!: number;
}
