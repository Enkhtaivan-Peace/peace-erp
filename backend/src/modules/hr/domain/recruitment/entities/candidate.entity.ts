import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'recruitment', name: 'candidates' })
export class Candidate {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  @Column()
  email!: string;

  @Column()
  phone!: string;
}
