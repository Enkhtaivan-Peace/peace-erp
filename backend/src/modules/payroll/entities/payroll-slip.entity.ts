import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'payroll', name: 'slips' })
export class PayrollSlip {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employeeId!: string;

  @Column({ type: 'date' })
  periodStart!: Date;

  @Column({ type: 'date' })
  periodEnd!: Date;

  @Column({ type: 'numeric' })
  baseSalary!: number;

  @Column({ type: 'numeric', default: 0 })
  bonus!: number;

  @Column({ type: 'numeric', default: 0 })
  deductions!: number;

  @Column({ type: 'numeric' })
  netSalary!: number;

  @Column()
  status!: string;
}
