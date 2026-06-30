import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrganizationTypeEntity } from './organization-type.entity';

@Injectable()
export class OrganizationTypeRepository {
  constructor(
    @InjectRepository(OrganizationTypeEntity)
    private readonly repo: Repository<OrganizationTypeEntity>,
  ) {}

  create(data: Partial<OrganizationTypeEntity>) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find({
      order: { createdAt: 'DESC' },
    });
  }

  findById(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  findByCode(code: string) {
    return this.repo.findOne({ where: { code } });
  }

  updateById(id: string, data: Partial<OrganizationTypeEntity>) {
    return this.repo.update({ id }, data);
  }

  deleteById(id: string) {
    return this.repo.delete({ id });
  }
}
