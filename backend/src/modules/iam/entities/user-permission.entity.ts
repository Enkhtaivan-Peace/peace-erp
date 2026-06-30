import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

import { User } from './user.entity';
import { Permission } from './permission.entity';

export enum PermissionEffect {
  ALLOW = 'ALLOW',
  DENY = 'DENY',
}
@Entity({ name: 'iam_user_permissions', schema: 'iam' })
@Index(['user', 'permission'], { unique: true })
export class UserPermission {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.id, { onDelete: 'CASCADE' })
  user?: User;

  @ManyToOne(() => Permission, (permission) => permission.id, {
    eager: true,
    onDelete: 'CASCADE',
  })
  permission!: Permission;

  @Column({
    type: 'enum',
    enum: PermissionEffect,
    default: PermissionEffect.ALLOW,
  })
  effect!: PermissionEffect;

  @Column({ nullable: true })
  reason!: string;

  @Column({ nullable: true })
  grantedBy!: string; // admin userId or system

  @CreateDateColumn()
  createdAt!: Date;
}
