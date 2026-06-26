import { Injectable } from '@nestjs/common';
import { DepartmentRepository } from '../repositories/department.repository';
import { DepartmentQueryRepository } from '../repositories/department-query.repository';

@Injectable()
export class DepartmentService {
  constructor(
    private readonly repo: DepartmentRepository,
    private readonly queryRepo: DepartmentQueryRepository,
  ) {}

  /**
   * CREATE
   */
  create(dto: any) {
    return this.repo.create(dto);
  }

  /**
   * UPDATE
   */
  update(id: string, dto: any) {
    return this.repo.updateById(id, dto);
  }

  /**
   * DELETE
   */
  delete(id: string) {
    return this.repo.deleteById(id);
  }

  /**
   * GET BY ID
   */
  findById(id: string) {
    return this.queryRepo.findById(id);
  }

  /**
   * LIST (STANDARD: pagination + search + sort)
   */
  findAll(query: any) {
    return this.queryRepo.findAll(query);
  }

  /**
   * ORG TREE
   */
  getTree() {
    return this.queryRepo.findTree();
  }

  /**
   * DEPARTMENT BY MANAGER
   */
  findByManager(managerId: string) {
    return this.queryRepo.findByManager(managerId);
  }
}
