import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AuditBaseEntity } from '../shared/base/audit.base.entity';
import { OrganizationTypeEntity } from '../organization-type/organization-type.entity';

@Entity({ name: 'org_organizations', schema: 'org' })
@Index(['code'], { unique: true })
export class Organization extends AuditBaseEntity {
  @Column()
  code!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  legalName!: string;

  @Column({ nullable: true })
  registrationNo!: string;

  @Column({ nullable: true })
  taxNo!: string;

  @Column({ type: 'uuid' })
  organizationTypeId!: string;

  @ManyToOne(() => OrganizationTypeEntity)
  @JoinColumn({ name: 'organizationTypeId' })
  organizationType!: OrganizationTypeEntity;

  @Column({ nullable: true })
  parentId?: string;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: 'parentId' })
  parent?: Organization;

  @Column({ default: true })
  isActive!: boolean;
}
