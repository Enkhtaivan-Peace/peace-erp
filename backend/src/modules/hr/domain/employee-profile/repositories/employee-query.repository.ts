import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';

import { EmployeeEntity } from '../entities/employee.entity';
import { EmployeeFilterDto } from '../dto/employee-filter.dto';

@Injectable()
export class EmployeeQueryRepository {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly repo: Repository<EmployeeEntity>,
  ) {}

  private qb(): SelectQueryBuilder<EmployeeEntity> {
    return this.repo.createQueryBuilder('emp');
  }

  async findAll(filter: EmployeeFilterDto) {
    const page = filter.page ?? 1;
    const limit = filter.limit ?? 20;
    const skip = (page - 1) * limit;

    const query = this.qb();

    if (filter.search) {
      query.andWhere(
        `(emp.firstName ILIKE :search
        OR emp.lastName ILIKE :search
        OR emp.employeeCode ILIKE :search)`,
        { search: `%${filter.search}%` },
      );
    }

    if (filter.status) {
      query.andWhere('emp.status = :status', {
        status: filter.status,
      });
    }

    if (filter.departmentId) {
      query.andWhere('emp.departmentId = :departmentId', {
        departmentId: filter.departmentId,
      });
    }

    if (filter.positionId) {
      query.andWhere('emp.positionId = :positionId', {
        positionId: filter.positionId,
      });
    }

    const sortBy = filter.sortBy ?? 'createdAt';
    const sortOrder = filter.sortOrder ?? 'DESC';

    query.orderBy(`emp.${sortBy}`, sortOrder);
    query.skip(skip).take(limit);

    const [data, total] = await query.getManyAndCount();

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
    return this.qb().where('emp.id = :id', { id }).getOne();
  }

  async findByUserId(userId: string) {
    return this.qb().where('emp.userId = :userId', { userId }).getOne();
  }
}
