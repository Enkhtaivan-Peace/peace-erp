import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { EmployeeEntity } from '../../employee/entities/employee.entity';

@Entity('hr_employment_contracts')
export class EmploymentContractEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  employeeId!: string;

  @ManyToOne(() => EmployeeEntity)
  @JoinColumn({ name: 'employeeId' })
  employee!: EmployeeEntity;

  @Column({
    type: 'enum',
    enum: ['FULL_TIME', 'CONTRACT', 'PART_TIME', 'INTERN'],
  })
  contractType!: string;

  @Column({ type: 'date' })
  startDate!: Date;

  @Column({ type: 'date', nullable: true })
  endDate!: Date;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  baseSalary!: number;

  @Column({ nullable: true })
  currency!: string;

  @Column({ nullable: true })
  workingHoursPerWeek!: number;

  @Column({
    type: 'enum',
    enum: ['ACTIVE', 'EXPIRED', 'TERMINATED'],
    default: 'ACTIVE',
  })
  status!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
