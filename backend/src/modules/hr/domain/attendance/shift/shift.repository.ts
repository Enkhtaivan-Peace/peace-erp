import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { ShiftEntity } from './shift.entity';

@Injectable()
export class ShiftRepository extends Repository<ShiftEntity> {
  constructor(private dataSource: DataSource) {
    super(ShiftEntity, dataSource.createEntityManager());
  }

  async createShift(entity: ShiftEntity) {
    return this.save(entity);
  }

  async softDeleteById(id: string) {
    return this.softDelete(id);
  }

  async restoreById(id: string) {
    return this.restore(id);
  }
}
