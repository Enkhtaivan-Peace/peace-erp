import {
  Repository,
  DeepPartial,
  FindOptionsWhere,
  ObjectLiteral,
} from 'typeorm';

export class BaseRepository<T extends ObjectLiteral> {
  constructor(protected readonly repo: Repository<T>) {}

  async create(data: DeepPartial<T>): Promise<T> {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async findAll(where?: FindOptionsWhere<T>) {
    return this.repo.find({
      where,
    });
  }

  async findOne(where: FindOptionsWhere<T>) {
    return this.repo.findOne({
      where,
    });
  }

  async updateById(id: string, data: Partial<T>) {
    return this.repo.update(id, data);
  }

  async deleteById(id: string) {
    return this.repo.delete(id);
  }
}
