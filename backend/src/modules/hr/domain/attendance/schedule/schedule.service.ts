import { Injectable, NotFoundException } from '@nestjs/common';
import { ScheduleRepository } from './schedule.repository';
import { ScheduleQueryRepository } from './schedule-query.repository';
import { ScheduleMapper } from './schedule.mapper';
import { ScheduleEntity } from './schedule.entity';
import { CreateScheduleDto } from './dto/create-schedule.dto';

@Injectable()
export class ScheduleService {
  constructor(
    private readonly repo: ScheduleRepository,
    private readonly queryRepo: ScheduleQueryRepository,
  ) {}

  async create(dto: CreateScheduleDto) {
    const entity = this.repo.createEntity(dto);

    const saved = await this.repo.save(entity);

    return ScheduleMapper.toDto(saved);
  }

  async findAll(query: any) {
    const result = await this.queryRepo.findAll(query);
    return {
      ...result,
      data: result.data.map(ScheduleMapper.toDto),
    };
  }

  async findById(id: string) {
    const data = await this.queryRepo.findById(id);
    if (!data) throw new NotFoundException('Schedule not found');
    return ScheduleMapper.toDto(data);
  }

  async update(id: string, dto: any) {
    await this.repo.update(id, dto);
    return this.findById(id);
  }

  async delete(id: string) {
    await this.repo.softDelete(id);
  }
}
