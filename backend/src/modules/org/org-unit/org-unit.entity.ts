import { Entity, Index, Column, ManyToOne } from 'typeorm';
import { Organization } from '../organization/organization.entity';
import { AuditBaseEntity } from '../shared/base/audit.base.entity';
import { OrgUnitType } from '../org-unit-type/org-unit-type.entity';

@Entity({name: 'org_units', schema: 'org'})
@Index(['organizationId', 'code'], { unique: true })
@Index(['path'])
@Index(['parentId'])
export class OrgUnit extends AuditBaseEntity {
  @Column()
  organizationId!: string;

  @ManyToOne(() => Organization)
  organization!: Organization;

  @Column({ nullable: true })
  parentId?: string;

  @ManyToOne(() => OrgUnit, { nullable: true })
  parent?: OrgUnit;

  @Column()
  orgUnitTypeId!: string;

  @ManyToOne(() => OrgUnitType)
  type?: OrgUnitType;

  @Column()
  code!: string;

  @Column()
  name!: string;

  @Column({ type: 'int', default: 0 })
  level!: number;

  @Column({ length: 500 })
  path!: string;

  @Column({ default: true })
  isActive!: boolean;
}
