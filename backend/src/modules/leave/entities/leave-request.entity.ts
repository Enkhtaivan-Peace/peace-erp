import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'leave', name: 'requests' })
export class LeaveRequest {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employeeId!: string;

  @Column()
  type!: string;

  @Column({ type: 'date' })
  startDate!: Date;

  @Column({ type: 'date' })
  endDate!: Date;

  @Column()
  reason!: string;

  @Column({ default: 'PENDING' })
  status!: string;
}
