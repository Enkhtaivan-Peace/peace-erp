import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AuditBaseEntity } from '../shared/base/audit.base.entity';

@Entity('org_organizations')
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

  @Column({ nullable: true })
  parentId?: string;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: 'parentId' })
  parent?: Organization;

  @Column({ default: true })
  isActive!: boolean;
}
