import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PositionEntity } from '../entities/position.entity';
import { BaseQueryDto } from '../../../../../common/dto/base-query.dto';

@Injectable()
export class PositionQueryRepository {
  constructor(
    @InjectRepository(PositionEntity)
    private readonly repo: Repository<PositionEntity>,
  ) {}

  async findAll(query: BaseQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const qb = this.repo.createQueryBuilder('p');

    // SEARCH
    if (query.search) {
      qb.andWhere(`(p.title ILIKE :search OR p.grade ILIKE :search)`, {
        search: `%${query.search}%`,
      });
    }

    // FILTER
    if ((query as any).departmentId) {
      qb.andWhere('p.departmentId = :departmentId', {
        departmentId: (query as any).departmentId,
      });
    }

    // SORT
    const sortBy = query.sortBy ?? 'level';
    const sortOrder = query.sortOrder ?? 'ASC';

    qb.orderBy(`p.${sortBy}`, sortOrder);

    // PAGINATION
    qb.skip(skip).take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string) {
    return this.repo.findOne({
      where: { id },
    });
  }

  async findByDepartment(departmentId: string) {
    return this.repo.find({
      where: { departmentId },
      order: { level: 'ASC' },
    });
  }

  async findHierarchy() {
    const positions = await this.repo.find();

    return positions.sort((a, b) => a.level - b.level);
  }
}
