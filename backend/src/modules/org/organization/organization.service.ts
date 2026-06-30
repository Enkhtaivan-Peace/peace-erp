import { Injectable } from '@nestjs/common';
import { OrganizationRepository } from './organization.repository';
import { CreateOrganizationDto } from './dto/create-organization.dto';

@Injectable()
export class OrganizationService {
  constructor(private readonly repo: OrganizationRepository) {}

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
    return this.repo.updateById(id, dto);
  }

  remove(id: string) {
    return this.repo.deleteById(id);
  }
}
