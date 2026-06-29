import { Injectable } from '@nestjs/common';
import { JobGradeRepository } from './job-grade.repository';

@Injectable()
export class JobGradeService {
  constructor(private readonly repo: JobGradeRepository) {}

  create(dto: any) {
    return this.repo.create(dto);
  }

  findAll() {
    return this.repo.findAll();
  }

  findOne(id: string) {
    return this.repo.findById(id);
  }

  update(id: string, dto: any) {
    return this.repo.update(id, dto);
  }

  remove(id: string) {
    return this.repo.delete(id);
  }
}
