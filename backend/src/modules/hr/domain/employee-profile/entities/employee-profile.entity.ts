import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { EmployeeEntity } from '../../employee/entities/employee.entity';

@Entity('hr_employee_profiles')
export class EmployeeProfileEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid', unique: true })
  employeeId!: string;

  @OneToOne(() => EmployeeEntity)
  @JoinColumn({ name: 'employeeId' })
  employee!: EmployeeEntity;

  @Column({ nullable: true })
  phone!: string;

  @Column({ nullable: true })
  email!: string;

  @Column({ nullable: true })
  address!: string;

  @Column({ nullable: true })
  emergencyContactName!: string;

  @Column({ nullable: true })
  emergencyContactPhone!: string;

  @Column({ nullable: true })
  nationality!: string;

  @Column({ type: 'date', nullable: true })
  birthDate!: Date;

  @Column({ nullable: true })
  gender!: string;

  @Column({ nullable: true })
  maritalStatus!: string;
}
