import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeEntity } from '../entities/employee.entity';
import { BaseRepository } from '../../../../../common/base/baseRepository';

@Injectable()
export class EmployeeRepository extends BaseRepository<EmployeeEntity> {
  constructor(
    @InjectRepository(EmployeeEntity)
    repo: Repository<EmployeeEntity>,
  ) {
    super(repo);
  }

  // employee-specific queries only
  findByUserId(userId: string) {
    return this.repo.findOne({ where: { userId } });
  }
}
