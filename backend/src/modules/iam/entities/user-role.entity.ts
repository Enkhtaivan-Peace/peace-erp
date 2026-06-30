import { Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';
import { Role } from './role.entity';

@Entity({ name: 'iam_user_roles', schema: 'iam' })
export class UserRole {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.roles)
  user!: User;

  @ManyToOne(() => Role, (role) => role.users)
  role!: Role;
}
