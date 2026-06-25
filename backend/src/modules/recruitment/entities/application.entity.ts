import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'recruitment', name: 'applications' })
export class Application {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  candidateId!: string;

  @Column()
  jobOpeningId!: string;

  @Column()
  status!: string;
}
