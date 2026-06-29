import { Injectable, NotFoundException } from '@nestjs/common';
import { ShiftRepository } from './shift.repository';
import { ShiftQueryRepository } from './shift-query.repository';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';
import { ShiftEntity } from './shift.entity';
import { ShiftMapper } from './shift.mapper';

@Injectable()
export class ShiftService {
  constructor(
    private readonly repo: ShiftRepository,
    private readonly queryRepo: ShiftQueryRepository,
  ) {}

  async create(dto: CreateShiftDto) {
    const entity = this.repo.create(dto as ShiftEntity);
    const saved = await this.repo.createShift(entity);
    return ShiftMapper.toDto(saved);
  }

  async findAll(query: any) {
    const result = await this.queryRepo.findAll(query);
    return {
      ...result,
      data: result.data.map(ShiftMapper.toDto),
    };
  }

  async findById(id: string) {
    const data = await this.queryRepo.findById(id);
    if (!data) throw new NotFoundException('Shift not found');
    return ShiftMapper.toDto(data);
  }

  async update(id: string, dto: UpdateShiftDto) {
    await this.repo.update(id, dto);
    return this.findById(id);
  }

  async delete(id: string) {
    return this.repo.softDeleteById(id);
  }

  async restore(id: string) {
    return this.repo.restoreById(id);
  }
}
