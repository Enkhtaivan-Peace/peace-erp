import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('hr_positions')
export class PositionEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  // belongs to department
  @Column({ type: 'uuid' })
  departmentId!: string;

  // hierarchy level (important for payroll & org chart)
  @Column({ default: 1 })
  level!: number;

  // salary grade mapping (future payroll use)
  @Column({ nullable: true })
  grade!: string;

  @Column({ default: true })
  isActive!: boolean;
}
