import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'workflow', name: 'tasks' })
export class WorkflowTask {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  instanceId!: string;

  @Column()
  name!: string;

  @Column()
  status!: string;
}
