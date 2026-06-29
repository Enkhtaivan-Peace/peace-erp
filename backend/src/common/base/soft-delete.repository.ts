import { IsNull, Repository } from 'typeorm';
import { BaseRepository } from './baseRepository';

export abstract class SoftDeleteRepository<
  T extends { id: string; deletedAt?: Date },
> extends BaseRepository<T> {
  constructor(repo: Repository<T>) {
    super(repo);
  }

  async findAllActive(where: any = {}) {
    return this.repo.find({
      where: {
        ...where,
        deletedAt: IsNull(),
      },
    });
  }

  async findOneActive(where: any) {
    return this.repo.findOne({
      where: {
        ...where,
        deletedAt: IsNull(),
      },
    });
  }

  async softDeleteById(id: string) {
    return this.repo.softDelete(id);
  }
}
