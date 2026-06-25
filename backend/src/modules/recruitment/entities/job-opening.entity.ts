import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'recruitment', name: 'job_openings' })
export class JobOpening {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  positionId!: string;

  @Column()
  openCount!: number;

  @Column()
  status!: string;
}
