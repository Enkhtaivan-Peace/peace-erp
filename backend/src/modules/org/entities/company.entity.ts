import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'org', name: 'companies' })
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ unique: true })
  registrationNumber!: string;

  @Column({ default: true })
  isActive!: boolean;
}
