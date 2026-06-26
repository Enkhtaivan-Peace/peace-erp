import { Injectable } from '@nestjs/common';
import { PositionRepository } from '../repositories/position.repository';
import { PositionQueryRepository } from '../repositories/position-query.repository';
import { BaseQueryDto } from '../../../../../common/dto/base-query.dto';

@Injectable()
export class PositionService {
  constructor(
    private readonly repo: PositionRepository,
    private readonly queryRepo: PositionQueryRepository,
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

  /**\
   * GET BY ID
   */
  findById(id: string) {
    return this.queryRepo.findById(id);
  }

  /**
   * LIST (STANDARDIZED)
   */
  findAll(query: BaseQueryDto) {
    return this.queryRepo.findAll(query);
  }

  /**
   * BY DEPARTMENT
   */
  findByDepartment(departmentId: string) {
    return this.queryRepo.findByDepartment(departmentId);
  }

  /**
   * HIERARCHY VIEW
   */
  getHierarchy() {
    return this.queryRepo.findHierarchy();
  }
}
