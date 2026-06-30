import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity({ name: 'iam_password_history', schema: 'iam' })
export class PasswordHistory {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  passwordHash!: string;
}
