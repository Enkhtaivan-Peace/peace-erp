import { Entity, Column, Index } from 'typeorm';
import { AuditBaseEntity } from '../shared/base/audit.base.entity';

@Entity('org_organization_types')
@Index(['name'], { unique: true })
export class OrganizationType extends AuditBaseEntity {
  @Column()
  name!: string;

  @Column({ nullable: true })
  description?: string;
}
