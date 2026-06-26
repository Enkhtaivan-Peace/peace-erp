import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DepartmentEntity } from '../entities/department.entity';
import { BaseRepository } from '../../../../../common/base/baseRepository';

@Injectable()
export class DepartmentRepository extends BaseRepository<DepartmentEntity> {
  constructor(
    @InjectRepository(DepartmentEntity)
    repo: Repository<DepartmentEntity>,
  ) {
    super(repo);
  }

  async findByCode(code: string) {
    return this.repo.findOne({
      where: { code },
    });
  }
}
