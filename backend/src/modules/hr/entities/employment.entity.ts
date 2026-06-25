import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'hr', name: 'employments' })
export class Employment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employeeId!: string;

  @Column()
  positionId!: string;

  @Column()
  departmentId!: string;

  @Column({ type: 'date' })
  startDate!: Date;

  @Column({ type: 'date', nullable: true })
  endDate!: Date;

  @Column({ type: 'numeric' })
  salary!: number;

  @Column()
  status!: string;
}
