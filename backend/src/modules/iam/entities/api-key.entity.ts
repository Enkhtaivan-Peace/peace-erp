import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'iam_api_keys', schema: 'iam' })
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
