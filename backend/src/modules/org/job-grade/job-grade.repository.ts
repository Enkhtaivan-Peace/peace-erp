import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { JobGrade } from './job-grade.entity';

@Injectable()
export class JobGradeRepository {
  constructor(
    @InjectRepository(JobGrade)
    private readonly repo: Repository<JobGrade>,
  ) {}

  create(data: Partial<JobGrade>) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find({
      where: { deletedAt: IsNull() },
      order: {
        level: 'ASC',
      },
    });
  }

  findById(id: string) {
    return this.repo.findOne({
      where: { id, deletedAt: IsNull() },
    });
  }

  async update(id: string, data: Partial<JobGrade>) {
    await this.repo.update({ id }, data);
    return this.findById(id);
  }

  async delete(id: string) {
    return this.repo.softDelete(id);
  }
}
