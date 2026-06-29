import { Injectable } from '@nestjs/common';
import { OrgUnitTypeRepository } from './org-unit-type.repository';

@Injectable()
export class OrgUnitTypeService {
  constructor(private readonly repo: OrgUnitTypeRepository) {}

  create(dto: any) {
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
