import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { OrgUnit } from '../../../../org/org-unit/org-unit.entity';
import { Position } from '../../../../org/position/position.entity';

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

  // 🔥 ORG UNIT (NEW CORE LINK)
  @Column({ type: 'uuid' })
  orgUnitId!: string;

  @Column({ type: 'uuid' })
  positionId!: string;

  // SELF HIERARCHY (MANAGER)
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

  // RELATIONS
  @ManyToOne(() => OrgUnit)
  @JoinColumn({ name: 'orgUnitId' })
  orgUnit?: OrgUnit;

  @ManyToOne(() => Position)
  @JoinColumn({ name: 'positionId' })
  position?: Position;

  @ManyToOne(() => EmployeeEntity, { nullable: true })
  @JoinColumn({ name: 'managerId' })
  manager?: EmployeeEntity;
}
