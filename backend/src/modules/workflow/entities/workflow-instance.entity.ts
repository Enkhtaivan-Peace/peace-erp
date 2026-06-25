import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'workflow', name: 'instances' })
export class WorkflowInstance {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  type!: string;

  @Column()
  state!: string;

  @Column({ type: 'jsonb' })
  context: any;

  @Column({ default: 'ACTIVE' })
  status!: string;
}
