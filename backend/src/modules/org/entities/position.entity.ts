import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'org', name: 'positions' })
export class Position {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  departmentId!: string;

  @Column()
  title!: string;

  @Column({ default: 1 })
  level!: number;
}
