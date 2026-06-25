import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'attendance', name: 'records' })
export class AttendanceRecord {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employeeId!: string;

  @Column({ type: 'date' })
  date!: Date;

  @Column({ nullable: true })
  checkIn!: string;

  @Column({ nullable: true })
  checkOut!: string;

  @Column({ default: 0 })
  overtimeMinutes!: number;

  @Column()
  status!: string;
}
