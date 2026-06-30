import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'iam_permissions', schema: 'iam' })
export class Permission {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  code!: string; // e.g. "HR.EMPLOYEE.READ"

  @Column()
  description!: string;
}
