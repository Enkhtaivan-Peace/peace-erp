import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { OrgUnitRepository } from './org-unit.repository';
import { OrgUnit } from './org-unit.entity';

@Injectable()
export class OrgUnitTreeService {
  constructor(
    private readonly repo: OrgUnitRepository,
    private readonly dataSource: DataSource,
  ) {}

  // =========================
  // 1. CREATE NODE
  // =========================
  async createNode(dto: any) {
    const parent = dto.parentId ? await this.repo.findById(dto.parentId) : null;

    const path = parent ? `${parent.path}.${dto.code}` : dto.code;

    const level = path.split('.').length - 1;

    return this.repo.create({
      ...dto,
      path,
      level,
    });
  }

  // =========================
  // 2. MOVE NODE (CORE ERP OPERATION)
  // =========================
  async moveNode(nodeId: string, newParentId: string | null) {
    return this.dataSource.transaction(async (manager) => {
      const repo = manager.getRepository(OrgUnit);

      const node = await repo.findOne({ where: { id: nodeId } });
      if (!node) throw new Error('Node not found');

      const newParent = newParentId
        ? await repo.findOne({ where: { id: newParentId } })
        : null;

      // ❗ Cycle protection
      if (newParent && newParent.path.startsWith(node.path)) {
        throw new Error('Invalid move: cycle detected');
      }

      const newPath = newParent ? `${newParent.path}.${node.code}` : node.code;

      const oldPath = node.path;

      const newLevel = newPath.split('.').length - 1;
      const levelDiff = newLevel - node.level;

      // =========================
      // UPDATE CURRENT NODE
      // =========================
      await repo.update(nodeId, {
        parentId: newParentId,
        path: newPath,
        level: newLevel,
      });

      // =========================
      // UPDATE SUBTREE
      // =========================
      const descendants = await repo
        .createQueryBuilder('org')
        .where('org.path LIKE :path', {
          path: `${oldPath}.%`,
        })
        .getMany();

      for (const child of descendants) {
        const relativePath = child.path.substring(oldPath.length);
        const updatedPath = newPath + relativePath;

        await repo.update(child.id, {
          path: updatedPath,
          level: child.level + levelDiff,
        });
      }

      return true;
    });
  }

  // =========================
  // 3. GET TREE (BY ORG)
  // =========================
  async getTree(organizationId: string) {
    return this.repo.findByOrganization(organizationId);
  }
}
