import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  JoinColumn,
  ManyToOne,
} from 'typeorm';

@Entity({ schema: 'audit', name: 'object_changes' })
export class ObjectChange {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'audit_id' })
  auditId!: string;

  /**
   * Өмнөх утга (JSON snapshot)
   */
  @Column({ type: 'jsonb', name: 'before_data', nullable: true })
  beforeData!: Record<string, any>;

  /**
   * Дараах утга (JSON snapshot)
   */
  @Column({ type: 'jsonb', name: 'after_data', nullable: true })
  afterData!: Record<string, any>;

  /**
   * Field-level diff metadata (optional advanced tracking)
   */
  @Column({ type: 'jsonb', nullable: true })
  diff!: Record<string, any>;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
