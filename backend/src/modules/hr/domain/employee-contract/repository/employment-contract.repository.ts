import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmploymentContractEntity } from '../entities/employment-contract.entity';

@Injectable()
export class EmploymentContractRepository {
  constructor(
    @InjectRepository(EmploymentContractEntity)
    private readonly repo: Repository<EmploymentContractEntity>,
  ) {}

  async create(data: Partial<EmploymentContractEntity>) {
    return this.repo.save(data);
  }

  async findByEmployeeId(employeeId: string) {
    return this.repo.find({
      where: { employeeId },
      order: { startDate: 'DESC' },
    });
  }

  async getActiveContract(employeeId: string) {
    return this.repo.findOne({
      where: {
        employeeId,
        status: 'ACTIVE',
      },
    });
  }

  async terminateContract(id: string) {
    return this.repo.update(id, {
      status: 'TERMINATED',
      endDate: new Date(),
    });
  }
}
