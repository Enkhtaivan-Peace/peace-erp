import { Entity, Column, Index } from 'typeorm';
import { AuditBaseEntity } from '../shared/base/audit.base.entity';

@Entity({ name: 'org_unit_types', schema: 'org' })
@Index(['code'], { unique: true })
@Index(['name'], { unique: true })
export class OrgUnitType extends AuditBaseEntity {
  /**
   * Unique business code
   * Example: COMPANY, DIVISION, DEPARTMENT, TEAM
   */
  @Column({ length: 50 })
  code!: string;

  /**
   * Human readable name
   * Example: Company, Division, Department
   */
  @Column({ length: 100 })
  name!: string;

  /**
   * Optional description for business context
   */
  @Column({ nullable: true, type: 'text' })
  description?: string;

  /**
   * Ordering for UI tree rendering
   */
  @Column({ type: 'int', default: 0 })
  sortOrder!: number;

  /**
   * Whether this type is active in system
   */
  @Column({ default: true })
  isActive!: boolean;
}
