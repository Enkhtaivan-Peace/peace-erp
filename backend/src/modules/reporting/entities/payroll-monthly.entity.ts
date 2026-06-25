import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
  CreateDateColumn,
} from 'typeorm';

@Entity({ schema: 'reporting', name: 'payroll_monthly' })
@Index(['employeeId', 'month'], { unique: true })
export class PayrollMonthly {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'employee_id' })
  employeeId!: string;

  /**
   * Сарын төлөөлөл (YYYY-MM-01 format recommended)
   */
  @Column({ type: 'date' })
  month!: Date;

  /**
   * Нийт цалин (gross)
   */
  @Column({ type: 'numeric', name: 'total_salary' })
  totalSalary!: number;

  /**
   * Bonus нийлбэр
   */
  @Column({ type: 'numeric', default: 0 })
  totalBonus!: number;

  /**
   * Суутгал нийлбэр
   */
  @Column({ type: 'numeric', default: 0 })
  totalDeductions!: number;

  /**
   * Net payment
   */
  @Column({ type: 'numeric', name: 'net_salary' })
  netSalary!: number;

  /**
   * Payroll slip count (performance metric)
   */
  @Column({ type: 'int', default: 0 })
  slipCount!: number;

  /**
   * Computation timestamp
   */
  @CreateDateColumn({ name: 'calculated_at' })
  calculatedAt!: Date;
}
