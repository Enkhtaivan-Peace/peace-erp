import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { OrgUnit } from './org-unit.entity';

@Injectable()
export class OrgUnitRepository {
  constructor(
    @InjectRepository(OrgUnit)
    private readonly repo: Repository<OrgUnit>,
  ) {}

  create(data: Partial<OrgUnit>) {
    return this.repo.save(data);
  }

  // =========================
  // FIND ALL (SAFE)
  // =========================
  findAll() {
    return this.repo.find({
      where: { deletedAt: IsNull() },
      relations: {
        parent: true,
        organization: true,
        type: true,
      },
      order: {
        path: 'ASC',
      },
    });
  }

  // =========================
  // FIND BY ID (ORG SAFE)
  // =========================
  findById(id: string) {
    return this.repo.findOne({
      where: { id, deletedAt: IsNull() },
      relations: {
        parent: true,
        organization: true,
        type: true,
      },
    });
  }

  // =========================
  // FIND BY ORG (SAFE + COMPLETE)
  // =========================
  findByOrganization(organizationId: string) {
    return this.repo.find({
      where: {
        organizationId,
        deletedAt: IsNull(),
      },
      relations: {
        parent: true,
        type: true,
      },
      order: {
        path: 'ASC',
      },
    });
  }

  // =========================
  // 🔥 NEW: SUBTREE QUERY (CRITICAL FOR ERP)
  // =========================
  findByPathPrefix(organizationId: string, path: string) {
    return this.repo
      .createQueryBuilder('org')
      .where('org.organizationId = :orgId', {
        orgId: organizationId,
      })
      .andWhere('org.path LIKE :path', {
        path: `${path}%`,
      })
      .andWhere('org.deletedAt IS NULL')
      .orderBy('org.path', 'ASC')
      .getMany();
  }

  // =========================
  // UPDATE
  // =========================
  async update(id: string, data: Partial<OrgUnit>) {
    await this.repo.update({ id, deletedAt: IsNull() }, data);
    return this.findById(id);
  }

  // =========================
  // DELETE (SOFT SAFE)
  // =========================
  async delete(id: string) {
    return this.repo.softDelete(id);
  }

  // =========================
  // VALIDATION: DUPLICATE CODE
  // =========================
  async existsByCode(organizationId: string, code: string) {
    const count = await this.repo.count({
      where: {
        organizationId,
        code,
        deletedAt: IsNull(),
      },
    });

    return count > 0;
  }

  // =========================
  // TREE SAFETY HELPER
  // =========================
  isDescendant(targetPath: string, sourcePath: string) {
    return targetPath.startsWith(sourcePath);
  }
}
