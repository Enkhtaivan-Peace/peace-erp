import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import { FilterCondition } from './filter.types';

export class FilterBuilder<T extends ObjectLiteral> {
  constructor(private qb: SelectQueryBuilder<T>) {}

  apply(filters: FilterCondition[]) {
    filters.forEach((filter, index) => {
      const paramKey = `val_${index}`;

      switch (filter.operator) {
        case 'eq':
          this.qb.andWhere(`${filter.field} = :${paramKey}`, {
            [paramKey]: filter.value,
          });
          break;

        case 'ne':
          this.qb.andWhere(`${filter.field} != :${paramKey}`, {
            [paramKey]: filter.value,
          });
          break;

        case 'like':
          this.qb.andWhere(`${filter.field} ILIKE :${paramKey}`, {
            [paramKey]: `%${filter.value}%`,
          });
          break;

        case 'in':
          this.qb.andWhere(`${filter.field} IN (:...${paramKey})`, {
            [paramKey]: filter.value,
          });
          break;

        case 'gt':
          this.qb.andWhere(`${filter.field} > :${paramKey}`, {
            [paramKey]: filter.value,
          });
          break;

        case 'lt':
          this.qb.andWhere(`${filter.field} < :${paramKey}`, {
            [paramKey]: filter.value,
          });
          break;

        case 'gte':
          this.qb.andWhere(`${filter.field} >= :${paramKey}`, {
            [paramKey]: filter.value,
          });
          break;

        case 'lte':
          this.qb.andWhere(`${filter.field} <= :${paramKey}`, {
            [paramKey]: filter.value,
          });
          break;
      }
    });

    return this.qb;
  }
}
