import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { EmployeeEntity } from '../entities/employee.entity';

@Injectable()
export class EmployeeOrgRepository {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly repo: Repository<EmployeeEntity>,
  ) {}

  /**
   * Get full org structure for one employee
   */
  async getEmployeeOrg(id: string) {
    return this.repo
      .createQueryBuilder('emp')
      .leftJoinAndSelect('emp.department', 'department')
      .leftJoinAndSelect('emp.position', 'position')
      .leftJoinAndSelect('emp.manager', 'manager')
      .where('emp.id = :id', { id })
      .getOne();
  }

  /**
   * Get all employees under a manager
   */
  async getTeamByManager(managerId: string) {
    return this.repo.find({
      where: { managerId },
    });
  }

  /**
   * Get employees by department (org view)
   */
  async getByDepartment(departmentId: string) {
    return this.repo.find({
      where: { departmentId },
    });
  }
}
