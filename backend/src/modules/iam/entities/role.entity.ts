import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { UserRole } from './user-role.entity';
import { RolePermission } from './role-permission.entity';

@Entity({ name: 'iam_roles', schema: 'iam' })
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  name!: string;

  @Column({ nullable: true })
  description!: string;

  @OneToMany(() => UserRole, (ur) => ur.role)
  users!: UserRole[];

  @OneToMany(() => RolePermission, (rp) => rp.role)
  permissions!: RolePermission[];
}
