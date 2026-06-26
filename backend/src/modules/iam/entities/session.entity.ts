import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('iam_sessions')
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.sessions)
  user!: User;

  @Column()
  refreshTokenHash!: string;

  @Column()
  ipAddress!: string;

  @Column()
  userAgent!: string;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ type: 'timestamp' })
  expiresAt!: Date;
}
