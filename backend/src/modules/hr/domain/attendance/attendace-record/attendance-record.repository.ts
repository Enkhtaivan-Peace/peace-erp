import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { AttendanceRecordEntity } from './attendance-record.entity';

@Injectable()
export class AttendanceRecordRepository extends Repository<AttendanceRecordEntity> {
  constructor(private dataSource: DataSource) {
    super(AttendanceRecordEntity, dataSource.createEntityManager());
  }
}
