import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { OrgUnitType } from './org-unit-type.entity';

@Injectable()
export class OrgUnitTypeRepository {
  constructor(
    @InjectRepository(OrgUnitType)
    private readonly repo: Repository<OrgUnitType>,
  ) {}

  create(data: Partial<OrgUnitType>) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find({
      where: { deletedAt: IsNull() },
      order: {
        sortOrder: 'ASC',
      },
    });
  }

  findById(id: string) {
    return this.repo.findOne({
      where: { id, deletedAt: IsNull() },
    });
  }

  async update(id: string, data: Partial<OrgUnitType>) {
    await this.repo.update({ id }, data);
    return this.findById(id);
  }

  async delete(id: string) {
    return this.repo.softDelete(id);
  }
}
