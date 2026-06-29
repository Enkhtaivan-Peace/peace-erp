import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ScheduleQueryDto } from './dto/schedule-query.dto';
import { ScheduleEntity } from './schedule.entity';

@Injectable()
export class ScheduleQueryRepository {
  constructor(private readonly dataSource: DataSource) {}

  async findAll(query: ScheduleQueryDto) {
    const qb = this.dataSource
      .getRepository(ScheduleEntity)
      .createQueryBuilder('schedule');

    if (query.employeeId) {
      qb.andWhere('schedule.employeeId = :employeeId', {
        employeeId: query.employeeId,
      });
    }

    if (query.shiftId) {
      qb.andWhere('schedule.shiftId = :shiftId', {
        shiftId: query.shiftId,
      });
    }

    if (query.status) {
      qb.andWhere('schedule.status = :status', {
        status: query.status,
      });
    }

    if (query.fromDate && query.toDate) {
      qb.andWhere('schedule.workDate BETWEEN :from AND :to', {
        from: query.fromDate,
        to: query.toDate,
      });
    }

    qb.orderBy(
      `schedule.${query.sortBy || 'workDate'}`,
      query.sortOrder || 'ASC',
    );

    const page = query.page || 1;
    const limit = query.limit || 20;

    qb.skip((page - 1) * limit);
    qb.take(limit);

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
    };
  }

  async findById(id: string) {
    return this.dataSource
      .getRepository(ScheduleEntity)
      .findOne({ where: { id } });
  }
}
