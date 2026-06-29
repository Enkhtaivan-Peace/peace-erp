import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Organization } from './organization.entity';
import { SoftDeleteRepository } from '../../../common/base/soft-delete.repository';

@Injectable()
export class OrganizationRepository extends SoftDeleteRepository<Organization> {
  constructor(
    @InjectRepository(Organization)
    repo: Repository<Organization>,
  ) {
    super(repo);
  }

  override findAll() {
    return this.repo.find({
      where: {
        deletedAt: IsNull(),
      },
      relations: {
        parent: true,
      },
    });
  }

  findById(id: string) {
    return this.repo.findOne({
      where: {
        id,
        deletedAt: IsNull(),
      },
      relations: {
        parent: true,
      },
    });
  }
}
