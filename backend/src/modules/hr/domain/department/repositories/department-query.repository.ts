import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DepartmentEntity } from '../entities/department.entity';

@Injectable()
export class DepartmentQueryRepository {
  constructor(
    @InjectRepository(DepartmentEntity)
    private readonly repo: Repository<DepartmentEntity>,
  ) {}

  async findAll(filter: any) {
    const page = filter.page ?? 1;
    const limit = filter.limit ?? 20;
    const skip = (page - 1) * limit;

    const qb = this.repo.createQueryBuilder('d');

    // SEARCH
    if (filter.search) {
      qb.andWhere(`(d.name ILIKE :search OR d.code ILIKE :search)`, {
        search: `%${filter.search}%`,
      });
    }

    // SORTING
    const sortBy = filter.sortBy ?? 'createdAt';
    const sortOrder = filter.sortOrder ?? 'DESC';

    qb.orderBy(`d.${sortBy}`, sortOrder);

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

  async findTree() {
    const departments = await this.repo.find();

    const map = new Map();
    const roots: Array<any> = [];

    departments.forEach((d) => {
      map.set(d.id, { ...d, children: [] });
    });

    map.forEach((d) => {
      if (d.parentId) {
        map.get(d.parentId)?.children.push(d);
      } else {
        roots.push(d);
      }
    });

    return roots;
  }

  async findByManager(managerId: string) {
    return this.repo.find({
      where: { managerId },
    });
  }
}
