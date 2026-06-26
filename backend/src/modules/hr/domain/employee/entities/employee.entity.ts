import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { DepartmentEntity } from '../../department/entities/department.entity';
import { PositionEntity } from '../../position/entities/position.entity';

@Entity('hr_employees')
export class EmployeeEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid', unique: true })
  userId!: string;

  @Column({ unique: true })
  employeeCode!: string;

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  // ORG STRUCTURE LINKS
  @Column({ type: 'uuid' })
  departmentId!: string;

  @Column({ type: 'uuid' })
  positionId!: string;

  // SELF REFERENCE (MANAGER HIERARCHY)
  @Column({ type: 'uuid', nullable: true })
  managerId!: string;

  @Column({
    type: 'enum',
    enum: ['ACTIVE', 'INACTIVE', 'TERMINATED'],
    default: 'ACTIVE',
  })
  status!: string;

  @Column({
    type: 'enum',
    enum: ['FULL_TIME', 'CONTRACT', 'INTERN'],
    default: 'FULL_TIME',
  })
  employmentType!: string;

  @Column({ nullable: true })
  createdBy!: string;

  @Column({ nullable: true })
  updatedBy!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => DepartmentEntity)
  @JoinColumn({ name: 'departmentId' })
  department?: DepartmentEntity;

  @ManyToOne(() => PositionEntity)
  @JoinColumn({ name: 'positionId' })
  position?: PositionEntity;

  @ManyToOne(() => EmployeeEntity, { nullable: true })
  @JoinColumn({ name: 'managerId' })
  manager?: EmployeeEntity;
}
