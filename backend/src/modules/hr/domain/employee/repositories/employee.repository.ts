import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeEntity } from '../entities/employee.entity';

@Injectable()
export class EmployeeRepository {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly repo: Repository<EmployeeEntity>,
  ) {}

  create(data: Partial<EmployeeEntity>) {
    return this.repo.save(data);
  }

  findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  findByOrgUnit(orgUnitId: string) {
    return this.repo.find({
      where: { orgUnitId },
    });
  }

  findByOrgSubtree(orgPath: string) {
    return this.repo
      .createQueryBuilder('emp')
      .innerJoin('emp.orgUnit', 'org')
      .where('org.path LIKE :path', {
        path: `${orgPath}%`,
      })
      .getMany();
  }

  updateById(id: string, data: Partial<EmployeeEntity>) {
    return this.repo.update({ id }, data);
  }
}
