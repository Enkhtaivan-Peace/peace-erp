import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('iam_password_history')
export class PasswordHistory {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  passwordHash!: string;
}
