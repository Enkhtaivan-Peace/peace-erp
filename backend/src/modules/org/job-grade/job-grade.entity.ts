import { Entity, Column, Index } from 'typeorm';
import { AuditBaseEntity } from '../shared/base/audit.base.entity';

@Entity('org_job_grades')
@Index(['code'], { unique: true })
@Index(['level'])
export class JobGrade extends AuditBaseEntity {
  @Column({ length: 50 })
  code!: string;

  @Column({ length: 100 })
  name!: string;

  @Column({ type: 'int' })
  level!: number;
}
