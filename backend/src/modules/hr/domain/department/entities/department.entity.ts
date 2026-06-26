import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('hr_departments')
export class DepartmentEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  code!: string;

  // TREE STRUCTURE
  @Column({ type: 'uuid', nullable: true })
  parentId!: string;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ nullable: true })
  managerId!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
