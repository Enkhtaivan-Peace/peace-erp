import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeProfileEntity } from '../../employee-profile/entities/employee-profile.entity';

@Injectable()
export class EmployeeProfileService {
  constructor(
    @InjectRepository(EmployeeProfileEntity)
    private readonly repo: Repository<EmployeeProfileEntity>,
  ) {}

  async create(employeeId: string, dto: any) {
    return this.repo.save({
      employeeId,
      ...dto,
    });
  }

  async update(employeeId: string, dto: any) {
    return this.repo.update({ employeeId }, dto);
  }

  async findByEmployeeId(employeeId: string) {
    return this.repo.findOne({
      where: { employeeId },
    });
  }
}
