import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('iam_api_keys')
export class ApiKey {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  key!: string;

  @Column()
  name!: string;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ type: 'timestamp' })
  expiresAt!: Date;
}
