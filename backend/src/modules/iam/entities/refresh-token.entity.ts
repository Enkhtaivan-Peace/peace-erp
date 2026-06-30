import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'iam_refresh_tokens', schema: 'iam' })
export class RefreshToken {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  tokenHash!: string;

  @Column()
  expiresAt!: Date;

  @Column({ default: false })
  revoked!: boolean;
}
