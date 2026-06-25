import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'audit', name: 'logs' })
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  entityName!: string;

  @Column()
  entityId!: string;

  @Column()
  action!: string;

  @Column()
  performedBy!: string;
}
