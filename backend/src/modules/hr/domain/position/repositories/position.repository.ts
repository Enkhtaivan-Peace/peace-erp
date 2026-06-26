import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PositionEntity } from '../entities/position.entity';
import { BaseRepository } from '../../../../../common/base/baseRepository';

@Injectable()
export class PositionRepository extends BaseRepository<PositionEntity> {
  constructor(
    @InjectRepository(PositionEntity)
    repo: Repository<PositionEntity>,
  ) {
    super(repo);
  }

  async findByTitle(title: string) {
    return this.repo.findOne({ where: { title } });
  }

  async findByDepartment(departmentId: string) {
    return this.repo.find({ where: { departmentId } });
  }
}
