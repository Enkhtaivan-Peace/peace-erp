import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { OrgUnit } from './org-unit.entity';

@Injectable()
export class OrgUnitTreeService {
  constructor(private readonly dataSource: DataSource) {}

  // =========================
  // CREATE NODE
  // =========================
  async createNode(dto: any) {
    return this.dataSource.transaction(async (manager) => {
      const repo = manager.getRepository(OrgUnit);

      const parent = dto.parentId
        ? await repo.findOne({
            where: { id: dto.parentId },
          })
        : null;

      const path = parent ? `${parent.path}.${dto.code}` : dto.code;
      const level = path.split('.').length - 1;

      return repo.save({
        ...dto,
        path,
        level,
      });
    });
  }

  // =========================
  // MOVE NODE (ERP SAFE VERSION)
  // =========================
  async moveNode(nodeId: string, newParentId: string | null) {
    return this.dataSource.transaction(async (manager) => {
      const repo = manager.getRepository(OrgUnit);

      const node = await repo.findOne({ where: { id: nodeId } });
      if (!node) throw new Error('Node not found');

      const newParent = newParentId
        ? await repo.findOne({ where: { id: newParentId } })
        : null;

      // =========================
      // Cycle protection
      // =========================
      if (newParent && newParent.path.startsWith(node.path)) {
        throw new Error('Invalid move: cycle detected');
      }

      const oldPath = node.path;
      const newPath = newParent ? `${newParent.path}.${node.code}` : node.code;

      const oldLevel = node.level;
      const newLevel = newPath.split('.').length - 1;
      const levelDiff = newLevel - oldLevel;

      // =========================
      // UPDATE NODE
      // =========================
      await repo.update(nodeId, {
        parentId: newParentId ?? undefined,
        path: newPath,
        level: newLevel,
      });

      // =========================
      // UPDATE SUBTREE (BULK - FIXED)
      // =========================
      const descendants = await repo
        .createQueryBuilder('org')
        .where('org.path LIKE :path', {
          path: `${oldPath}.%`,
        })
        .getMany();

      if (descendants.length === 0) return true;

      const bulkUpdates = descendants.map((child) => {
        const suffix = child.path.slice(oldPath.length);

        return repo.update(child.id, {
          path: `${newPath}${suffix}`,
          level: child.level + levelDiff,
        });
      });

      await Promise.all(bulkUpdates);

      return true;
    });
  }

  // =========================
  // GET TREE
  // =========================
  async getTree(organizationId: string, manager: any) {
    const repo = manager.getRepository(OrgUnit);

    return repo.find({
      where: { organizationId },
      order: { path: 'ASC' },
    });
  }
}
