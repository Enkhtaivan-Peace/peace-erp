import { Injectable } from '@nestjs/common';
import { DataSource, SelectQueryBuilder } from 'typeorm';
import { ShiftEntity } from './shift.entity';
import { ShiftQueryDto } from './dto/shift-query.dto';

@Injectable()
export class ShiftQueryRepository {
  constructor(private readonly dataSource: DataSource) {}

  private baseQuery(): SelectQueryBuilder<ShiftEntity> {
    return this.dataSource
      .getRepository(ShiftEntity)
      .createQueryBuilder('shift');
  }

  /**
   * LIST QUERY (Pagination + Filter + Sort + Search)
   */
  async findAll(query: ShiftQueryDto) {
    const qb = this.baseQuery();

    this.applyCompanyFilter(qb, query);
    this.applySearch(qb, query);
    this.applyStatusFilter(qb, query);
    this.applySorting(qb, query);

    const page = query.page && query.page > 0 ? query.page : 1;
    const limit = query.limit && query.limit > 0 ? query.limit : 20;

    qb.skip((page - 1) * limit);
    qb.take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      pageCount: Math.ceil(total / limit),
    };
  }

  /**
   * SINGLE ITEM
   */
  async findById(id: string) {
    return this.baseQuery().where('shift.id = :id', { id }).getOne();
  }

  /**
   * EXISTS CHECK (code)
   */
  async existsByCode(companyId: string, code: string) {
    const result = await this.dataSource
      .getRepository(ShiftEntity)
      .createQueryBuilder('shift')
      .select('shift.id')
      .where('shift.companyId = :companyId', { companyId })
      .andWhere('shift.code = :code', { code })
      .getOne();

    return !!result;
  }

  /**
   * EXISTS CHECK (name)
   */
  async existsByName(companyId: string, name: string) {
    const result = await this.dataSource
      .getRepository(ShiftEntity)
      .createQueryBuilder('shift')
      .select('shift.id')
      .where('shift.companyId = :companyId', { companyId })
      .andWhere('shift.name = :name', { name })
      .getOne();

    return !!result;
  }

  // =========================
  // PRIVATE FILTERS
  // =========================

  private applyCompanyFilter(
    qb: SelectQueryBuilder<ShiftEntity>,
    query: ShiftQueryDto,
  ) {
    if (query.companyId) {
      qb.andWhere('shift.companyId = :companyId', {
        companyId: query.companyId,
      });
    }
  }

  private applySearch(
    qb: SelectQueryBuilder<ShiftEntity>,
    query: ShiftQueryDto,
  ) {
    if (query.search) {
      qb.andWhere(
        `(shift.name ILIKE :search OR shift.code ILIKE :search OR shift.description ILIKE :search)`,
        {
          search: `%${query.search}%`,
        },
      );
    }
  }

  private applyStatusFilter(
    qb: SelectQueryBuilder<ShiftEntity>,
    query: ShiftQueryDto,
  ) {
    if (query.status) {
      qb.andWhere('shift.status = :status', {
        status: query.status,
      });
    }
  }

  private applySorting(
    qb: SelectQueryBuilder<ShiftEntity>,
    query: ShiftQueryDto,
  ) {
    const allowedSortFields = [
      'createdAt',
      'updatedAt',
      'name',
      'code',
      'startTime',
      'endTime',
    ];

    const sortBy = allowedSortFields.includes(query.sortBy || '')
      ? query.sortBy
      : 'createdAt';

    const sortOrder = query.sortOrder === 'ASC' ? 'ASC' : 'DESC';

    qb.orderBy(`shift.${sortBy}`, sortOrder);
  }
}
