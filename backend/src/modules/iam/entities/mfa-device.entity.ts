import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'iam_mfa_devices', schema: 'iam' })
export class MfaDevice {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  type!: string; // TOTP / SMS / Email

  @Column()
  secret!: string;

  @Column({ default: true })
  isActive!: boolean;
}
