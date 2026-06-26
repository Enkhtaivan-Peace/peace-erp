import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DepartmentEntity } from '../entities/department.entity';

@Injectable()
export class DepartmentTreeService {
  constructor(
    @InjectRepository(DepartmentEntity)
    private repo: Repository<DepartmentEntity>,
  ) {}

  async getTree() {
    const departments = await this.repo.find();

    const map = new Map();
    const roots: Array<any> = [];

    departments.forEach((d) => {
      map.set(d.id, { ...d, children: [] });
    });

    map.forEach((d) => {
      if (d.parentId) {
        map.get(d.parentId)?.children.push(d);
      } else {
        roots.push(d);
      }
    });

    return roots;
  }
}
