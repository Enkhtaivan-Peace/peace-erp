import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'reporting', name: 'employee_snapshot' })
export class EmployeeSnapshot {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employeeId!: string;

  @Column({ type: 'jsonb' })
  snapshot: any;
}
