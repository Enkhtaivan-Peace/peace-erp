import { Entity, Index, Column, ManyToOne } from 'typeorm';
import { OrgUnit } from '../org-unit-type/org-unit-type.entity';
import { AuditBaseEntity } from '../shared/base/audit.base.entity';

@Entity('org_positions')
@Index(['orgUnitId'])
@Index(['code'], { unique: true })
export class Position extends AuditBaseEntity {
  @Column()
  orgUnitId!: string;

  @ManyToOne(() => OrgUnit)
  orgUnit!: OrgUnit;

  @Column()
  title!: string;

  @Column()
  code!: string;

  @Column({ nullable: true })
  reportsToId?: string;

  @ManyToOne(() => Position, { nullable: true })
  reportsTo?: Position;

  @Column({ default: 1 })
  headcount!: number;

  @Column({ default: false })
  isManager!: boolean;
}
