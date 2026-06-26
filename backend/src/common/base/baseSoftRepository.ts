import { FindOptionsWhere } from 'typeorm';
import { BaseRepository } from './baseRepository';

export class BaseSoftRepository<
  T extends { isActive?: boolean },
> extends BaseRepository<T> {
  async softDeleteById(id: string) {
    return this.repo.update(
      id as any,
      {
        isActive: false,
      } as any,
    );
  }

  async restoreById(id: string) {
    return this.repo.update(
      id as any,
      {
        isActive: true,
      } as any,
    );
  }

  async findActive(where?: FindOptionsWhere<T>) {
    return this.repo.find({
      where: {
        ...(where as any),
        isActive: true,
      } as any,
    });
  }
}
