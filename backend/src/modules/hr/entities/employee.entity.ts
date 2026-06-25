import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'hr', name: 'employees' })
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ nullable: true })
  userId!: string;

  @Column()
  companyId!: string;

  @Column({ unique: true })
  employeeCode!: string;

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  @Column({ nullable: true })
  email!: string;

  @Column({ nullable: true })
  phone!: string;

  @Column({ default: true })
  isActive!: boolean;
}
