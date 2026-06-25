import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuditLog } from './entities/audit-log.entity';
import { ObjectChange } from './entities/object-changes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AuditLog, ObjectChange])],
})
export class AuditModule {}
