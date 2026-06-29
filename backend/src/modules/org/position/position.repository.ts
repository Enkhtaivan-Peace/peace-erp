import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Position } from './position.entity';

@Injectable()
export class PositionRepository {
  constructor(
    @InjectRepository(Position)
    private readonly repo: Repository<Position>,
  ) {}

  create(data: Partial<Position>) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find({
      where: { deletedAt: IsNull() },
      relations: {
        orgUnit: true,
        reportsTo: true,
      },
    });
  }

  findById(id: string) {
    return this.repo.findOne({
      where: { id, deletedAt: IsNull() },
      relations: {
        orgUnit: true,
        reportsTo: true,
      },
    });
  }

  findByOrgUnit(orgUnitId: string) {
    return this.repo.find({
      where: {
        orgUnitId,
        deletedAt: IsNull(),
      },
      relations: {
        reportsTo: true,
      },
    });
  }

  async update(id: string, data: Partial<Position>) {
    await this.repo.update({ id }, data);
    return this.findById(id);
  }

  async delete(id: string) {
    return this.repo.softDelete(id);
  }
}
