import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'org', name: 'departments' })
export class Department {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  companyId!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  parentId!: string;
}
