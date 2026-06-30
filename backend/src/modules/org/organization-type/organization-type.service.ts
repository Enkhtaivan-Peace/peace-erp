import { Injectable, NotFoundException } from '@nestjs/common';
import { OrganizationTypeRepository } from './organization-type.repository';

@Injectable()
export class OrganizationTypeService {
  constructor(private readonly repo: OrganizationTypeRepository) {}

  create(dto: any) {
    return this.repo.create(dto);
  }

  findAll() {
    return this.repo.findAll();
  }

  async findOne(id: string) {
    const data = await this.repo.findById(id);
    if (!data) throw new NotFoundException('OrganizationType not found');
    return data;
  }

  async update(id: string, dto: any) {
    await this.findOne(id);
    return this.repo.updateById(id, dto);
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.repo.deleteById(id);
  }
}
