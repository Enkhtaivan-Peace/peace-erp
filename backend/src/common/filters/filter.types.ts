export type FilterOperator =
  | 'eq'
  | 'ne'
  | 'in'
  | 'like'
  | 'gt'
  | 'lt'
  | 'gte'
  | 'lte';

export interface FilterCondition {
  field: string;
  operator: FilterOperator;
  value: any;
}
