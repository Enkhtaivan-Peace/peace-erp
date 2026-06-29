import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { OrgUnit } from './org-unit.entity';

@Injectable()
export class OrgUnitRepository {
  constructor(
    @InjectRepository(OrgUnit)
    private readonly repo: Repository<OrgUnit>,
  ) {}

  create(data: Partial<OrgUnit>) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find({
      where: { deletedAt: IsNull() },
      relations: {
        parent: true,
        organization: true,
        type: true,
      },
      order: {
        path: 'ASC',
      },
    });
  }

  findById(id: string) {
    return this.repo.findOne({
      where: { id, deletedAt: IsNull() },
      relations: {
        parent: true,
        organization: true,
        type: true,
      },
    });
  }

  findByOrganization(organizationId: string) {
    return this.repo.find({
      where: {
        organizationId,
        deletedAt: IsNull(),
      },
      relations: {
        parent: true,
        type: true,
      },
      order: {
        path: 'ASC',
      },
    });
  }

  async update(id: string, data: Partial<OrgUnit>) {
    await this.repo.update({ id }, data);
    return this.findById(id);
  }

  async delete(id: string) {
    return this.repo.softDelete(id);
  }
}
