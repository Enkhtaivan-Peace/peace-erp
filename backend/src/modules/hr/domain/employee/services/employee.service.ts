import { Injectable } from '@nestjs/common';
import { OrgUnitRepository } from '../../../../org/org-unit/org-unit.repository';
import { EmployeeRepository } from '../repositories/employee.repository';

@Injectable()
export class EmployeeService {
  constructor(
    private readonly employeeRepo: EmployeeRepository,
    private readonly orgRepo: OrgUnitRepository,
  ) {}

  async create(dto: any) {
    return this.employeeRepo.create(dto);
  }

  async getByOrgUnit(orgUnitId: string) {
    return this.employeeRepo.findByOrgUnit(orgUnitId);
  }

  async getByOrgSubtree(orgUnitId: string) {
    const org = await this.orgRepo.findById(orgUnitId);

    return this.employeeRepo.findByOrgSubtree(org!.path);
  }

  async moveEmployeeToOrg(employeeId: string, orgUnitId: string) {
    return this.employeeRepo.updateById(employeeId, {
      orgUnitId,
    });
  }
}
