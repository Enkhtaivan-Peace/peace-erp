export class EmployeeFilterDto {
  page: number = 1;

  limit: number = 20;

  search?: string;

  status?: 'ACTIVE' | 'INACTIVE' | 'TERMINATED';

  departmentId?: string;

  positionId?: string;

  sortBy?: 'createdAt' | 'employeeCode';

  sortOrder?: 'ASC' | 'DESC';
}
