import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'iam_password_reset_tokens', schema: 'iam' })
export class PasswordResetToken {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  tokenHash!: string;

  @Column()
  expiresAt!: Date;

  @Column({ default: false })
  used!: boolean;
}
