import { Injectable } from '@nestjs/common';
import { EmployeeRepository } from '../repositories/employee.repository';
import { EmployeeQueryRepository } from '../repositories/employee-query.repository';
import { EmployeeFilterDto } from '../dto/employee-filter.dto';

@Injectable()
export class EmployeeService {
  constructor(
    private readonly repo: EmployeeRepository,
    private readonly queryRepo: EmployeeQueryRepository, // ✅ ADD THIS
  ) {}

  async create(dto: any, iamUserId: string) {
    const employee = await this.repo.create({
      ...dto,
      userId: iamUserId,
      status: 'ACTIVE',
    });

    // future: emit event
    // this.eventEmitter.emit(new EmployeeCreatedEvent(employee));

    return employee;
  }

  async findAll(filter: EmployeeFilterDto) {
    return this.queryRepo.findAll(filter); // ✅ now valid
  }

  async findById(id: string) {
    return this.queryRepo.findById(id); // (best practice: read side)
  }

  async update(id: string, dto: any) {
    return this.repo.update(id, dto);
  }

  async terminate(id: string) {
    return this.repo.update(id, {
      status: 'TERMINATED',
    });
  }
}
