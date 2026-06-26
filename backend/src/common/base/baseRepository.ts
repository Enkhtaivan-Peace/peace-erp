import {
  Repository,
  FindOptionsWhere,
  DeepPartial,
  ObjectLiteral,
} from 'typeorm';

export class BaseRepository<T extends ObjectLiteral> extends Repository<T> {
  async createEntity(data: DeepPartial<T>): Promise<T> {
    const entity = this.create(data);
    return this.save(entity);
  }

  async findActive(where: FindOptionsWhere<T>) {
    return this.find({
      where: {
        ...where,
        isActive: true as any,
      },
    });
  }

  async softDeleteById(id: string) {
    return this.update(
      id as any,
      {
        isActive: false,
      } as any,
    );
  }

  async restoreById(id: string) {
    return this.update(
      id as any,
      {
        isActive: true,
      } as any,
    );
  }
}
