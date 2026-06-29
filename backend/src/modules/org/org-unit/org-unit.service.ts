import { Injectable } from '@nestjs/common';
import { OrgUnitRepository } from './org-unit.repository';
import { PathBuilderUtil } from '../shared/utils/path-builder.util';

@Injectable()
export class OrgUnitService {
  constructor(private readonly repo: OrgUnitRepository) {}

  async create(dto: any) {
    return this.repo.create(dto);
  }

  findAll() {
    return this.repo.findAll();
  }

  findOne(id: string) {
    return this.repo.findById(id);
  }

  update(id: string, dto: any) {
    return this.repo.update(id, dto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
