import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Role } from './role.entity';
import { Permission } from './permission.entity';

@Entity({ name: 'iam_role_permissions', schema: 'iam' })
export class RolePermission {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Role, (role) => role.permissions)
  role!: Role;

  @ManyToOne(() => Permission)
  permission!: Permission;
}
