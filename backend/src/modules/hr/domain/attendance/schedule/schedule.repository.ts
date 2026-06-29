import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { ScheduleEntity } from './schedule.entity';

@Injectable()
export class ScheduleRepository extends Repository<ScheduleEntity> {
  constructor(dataSource: DataSource) {
    super(ScheduleEntity, dataSource.createEntityManager());
  }

  createEntity(dto: Partial<ScheduleEntity>) {
    return this.create(dto);
  }
}
